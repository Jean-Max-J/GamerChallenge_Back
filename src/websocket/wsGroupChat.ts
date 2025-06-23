// ! NICO TES CHIANT DE PAS AVOIR UTILISER SOCKET.IO ! <3

import { Socket } from 'net';
import { IncomingMessage } from 'http';
import url from 'url';
import WebSocket from 'ws';
import { WebSocketServer } from 'ws';
import { GroupMember, User, GroupMessage, Notification, Group } from '../models/Associations';

// ! TODO - Chercher pourquoi sur la deuxieme fenetre quand on "discute" tout les messages sont en double (avant de faire un f5 uniquement)
// ! Et pourquoi l'avatar et constamment celui de l'utilisateur et pas celui de l'envoyeur

//On type ici pour garder le tout enssemble
type UserSocket = {
  ws: WebSocket;
  groups: number[];
};

// Map de clients avec l'id de l'utilisateur et la liste des sockets liés à l'utilisateur
// tres utile car l'utilisateur peut se connecter avec plusieurs appareils différents
// et on peut ainsi envoyer des messages a un utilisateur sur tous ses appareils
// 1websocket par appareil
const clients = new Map<number, UserSocket[]>();

// Server WebSocket
const wss = new WebSocketServer({
  // On indique que le serveur WebSocket va être géré par le serveur HTTP
  noServer: true,
});

// Connection WebSocket avec l'id de l'utilisateur
wss.on('connection', async (ws: WebSocket, user_id: number) => {
  // On verifie les groupes auxquelsappartient l'utilisateur
  const memberships = await GroupMember.findAll({ where: { user_id } });
  const groups = memberships.map((membership) => membership.group_id);

  //On initialsse un tablea vide si l'user n'était pas co
  if (!clients.has(user_id)) clients.set(user_id, []);
  //puis on lui push ses groupes et le socket
  clients.get(user_id)!.push({ ws, groups });

  //On écoute les message entrant par ce WS
  ws.on('message', async (raw) => {
    try {
      //on recup le group et le message
      const { group_id, content } = JSON.parse(raw.toString());

      // Verifie que l'utilisateur appartient au groupe
      if (!groups.includes(group_id)) {
        //sinon refuse l'envoi de message
        ws.send(JSON.stringify({ type: 'error', message: 'Accès refusé au groupe.' }));
        return;
      }

      //on recup l'user qui envoi le message pour son username
      const user = await User.findByPk(user_id);

      //on met le message en bdd
      await GroupMessage.create({
        user_id,
        group_id,
        content,
      });
      const groupName = await Group.findOne({ where: { id: group_id } });
      if (!user) return;
      // Prépare le message à envoyer
      const message = {
        type: 'message',
        sender: { id: user_id, username: user.username, avatar: user.avatar },
        group_id,
        content,
        created_at: new Date(),
        onlineUsers: Array.from(clients.keys()).filter((id) => {
          return clients.get(id)?.some((socket) => socket.groups.includes(group_id));
        }),
      };

      // Diffuse à tous les membres connectés du groupe
      for (const [otherUserId, sockets] of clients.entries()) {
        for (const socketObj of sockets) {
          //on verifie si le socket appartiens bien a un membre du groupe qui est connecté
          if (socketObj.groups.includes(group_id) && socketObj.ws.readyState === WebSocket.OPEN) {
            //si c'est bon on lui envoi le message
            socketObj.ws.send(JSON.stringify(message));
          }
        }
      }
      //on recupere tout les autres membres du groupe
      const otherMembers = await GroupMember.findAll({
        where: { group_id },
      });

      //et on leurs envoi la notification
      for (const member of otherMembers) {
        if (member.user_id !== user_id) {
          await Notification.create({
            follower_id: user_id, // celui qui émet
            followed_id: member.user_id, // le membre notifié
            content: `${user?.username} a envoyé un message dans le groupe ${groupName!.name}`,
            is_read: false,
          });
        }
      }
    } catch (e) {
      ws.send(JSON.stringify({ type: 'error', message: 'Message invalide.' }));
    }
  });

  ws.on('close', () => {
    const userSockets = clients.get(user_id);
    if (!userSockets) return;
    //on filtre les WS hors ligne
    const remaining = userSockets.filter((socket) => socket.ws !== ws);

    //et on suppr le user si plus aucun socekt
    if (remaining.length === 0) {
      clients.delete(user_id);
    } else {
      clients.set(user_id, remaining);
    }
  });
});
// On passe la requete du protocole HTTP au protocole WebSocket
export function handleUpgrade(request: IncomingMessage, socket: Socket, head: Buffer) {
  const parsedUrl = url.parse(request.url || '', true);
  const user_id = parseInt(parsedUrl.query.user_id as string);

  // Si aucun ID ou ID invalide on detrui
  if (!user_id || isNaN(user_id)) return socket.destroy();

  // Sinon on "upgrade" la requête vers WebSocket, et on déclenche manuellement l'événement "connection"
  wss.handleUpgrade(request, socket, head, (ws) => {
    wss.emit('connection', ws, user_id);
  });
}

export default wss;
