import express from 'express';
import sequelize from './configs/sequelize'; // ✅ ton fichier de config Sequelize
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mainRouter from './routes/_mainRouter';
import { buildSwaggerConfig } from './configs/swagger.conf';
import expressJSDocSwagger from 'express-jsdoc-swagger';
import { handleUpgrade as handleNotifUpgrade } from './websocket/websocketServer';
import { handleUpgrade as handleChatUpgrade } from './websocket/wsGroupChat';
import http from 'http';
import net from 'net';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// on initialise CORS
app.use(
  cors({
    //Origin lui donnée le site autorisés
    // à accéder à l'API
    origin: 'http://localhost:5173',
    //Les différentes méthodes autorisées pour les requêtes
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    //et les credentials pour les cookies etc...
    credentials: true,
  }),
);

//* Toutes les routes sont appelé dans mainRouter pour garder le index.ts le plus propre possible !
app.use(mainRouter);

// On crée le serveur HTTP pour permettre le Websocket car express ne supporte pas le Websocket
//les websockets commencent par un HTTP Upgrade
const server = http.createServer(app);

// On ajoute le serveur HTTP au serveur WebSocket
// les websockets envoient une requete special HTTP GET avec un en-tete Upgrade: websocket
// le server accepte alors la requete et la transforme en WebSocket
server.on('upgrade', (req, socket, head) => {
  const parsedUrl = new URL(req.url!, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  // Cast socket en net.Socket
  const netSocket = socket as net.Socket;

  if (pathname === '/ws/chat') {
    handleChatUpgrade(req, netSocket, head);
  } else if (pathname === '/ws/notifications') {
    handleNotifUpgrade(req, netSocket, head);
  } else {
    netSocket.destroy();
  }
});

// On lance le serveur
server.listen(Number(PORT), async () => {
  try {
    await sequelize.authenticate(); // test de la connexion
    console.log('OK connexion réussie !');

    // await sequelize.sync(); // Tu peux décommenter plus tard pour créer les tables
  } catch (error) {
    console.error('Erreur : Pas de connexion :', error);
  }
  expressJSDocSwagger(app)(buildSwaggerConfig());
  console.log(`Server running ✅ at http://localhost:${PORT}`);
});
