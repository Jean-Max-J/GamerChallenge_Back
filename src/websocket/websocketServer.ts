import { Socket } from 'net';
import { IncomingMessage } from 'http';
import url from 'url';
import WebSocket from 'ws';
import { WebSocketServer } from 'ws';

// ! TODO - Chercher pourquoi les notifs des participations ne sont plus fonctionnel
// ! et pourquoi celui uqi envoi un message dans le chat recois des notifs a son propre nom

// Map de clients avec l'id de l'utilisateur et la liste des sockets liés à l'utilisateur
// tres utile car l'utilisateur peut se connecter avec plusieurs appareils différents
// et on peut ainsi envoyer des messages a un utilisateur sur tous ses appareils
// 1websocket par appareil
const clients = new Map<number, Set<WebSocket>>();

// Server WebSocket
const wss = new WebSocketServer({
  // On indique que le serveur WebSocket va être géré par le serveur HTTP
  noServer: true,
});

// Connection WebSocket avec l'id de l'utilisateur
wss.on('connection', (ws: WebSocket, user_id: number) => {
  if (!clients.has(user_id)) {
    // Si c'est la premiere fois que l'utilisateur se connecte
    // On crée un Set vide pour stocker les sockets de l'utilisateur
    clients.set(user_id, new Set());
  }
  // On ajoute le socket dans le set de l'utilisateur
  clients.get(user_id)?.add(ws);

  ws.on('close', () => {
    // Quand le socket se ferme
    clients.get(user_id)?.delete(ws);
    // Si le set est vide
    if (clients.get(user_id)?.size === 0) {
      // On supprime l'utilisateur du map
      clients.delete(user_id);
    }
  });
});

// HandleUpgrade permet de passer les requetes du protocole HTTP au protocole WebSocket
export function handleUpgrade(request: IncomingMessage, socket: Socket, head: Buffer) {
  // On parse l'url pour récupérer l'id de l'utilisateur
  const parsedUrl = url.parse(request.url || '', true);
  // On récupère l'id de l'utilisateur
  const user_id = parseInt(parsedUrl.query.user_id as string);

  // Si l'id est invalide
  if (!user_id || isNaN(user_id)) {
    socket.destroy(); // On coupe la connexion
    return;
  }

  // On passe la requete du protocole HTTP au protocole WebSocket
  wss.handleUpgrade(request, socket, head, (ws) => {
    wss.emit('connection', ws, user_id);
  });
}

// Fonction pour envoyer un message à un utilisateur
export function notifyUser(user_id: number, message: string) {
  // On récupère le set de sockets de l'utilisateur
  const userSockets = clients.get(user_id);
  if (userSockets) {
    // On parcourt le set de sockets
    userSockets.forEach((ws) => {
      // On vérifie que le socket est ouvert
      if (ws.readyState === ws.OPEN) {
        // On envoie le message
        ws.send(JSON.stringify({ type: 'notification', content: message }));
      }
    });
  }
}
export default wss;
