import express from 'express';
import sequelize from './configs/sequelize'; // ✅ ton fichier de config Sequelize
import dotenv from 'dotenv';
import routerChallenges from './routes/challengeRoutes';
import cors from 'cors';
import GamesRoutes from './routes/GamesRoutes'; // ✅ ton fichier de routes
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// on initialise CORS
app.use(GamesRoutes)
app.use(cors({

  //Origin lui donnée le site autorisés
  // à accéder à l'API
  "origin": 'http://localhost:5173',
  //Les différentes méthodes autorisées pour les requêtes
  "methods": "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
  //et les credentials pour les cookies etc...
  credentials: true,
}));

app.use(routerChallenges)

app.listen(Number(PORT), async () => {
  try {
    await sequelize.authenticate(); // test de la connexion
    console.log('OK connexion réussie !');

    // await sequelize.sync(); // Tu peux décommenter plus tard pour créer les tables
  } catch (error) {
    console.error('Erreur : Pas de connexion :', error);
  }

  console.log(`Server running ✅ at http://localhost:${PORT}`);
});
