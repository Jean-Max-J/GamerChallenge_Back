import express from 'express';
import sequelize from './configs/sequelize'; // ✅ ton fichier de config Sequelize
import dotenv from 'dotenv';
import routerChallenges from './routes/challengeRoutes';
import cors from 'cors';
import GamesRoutes from './routes/GamesRoutes'; // ✅ ton fichier de routes
import authRoutes from './routes/authRoutes';
import participationRoutes from './routes/participationRoutes';
import cookieParser from 'cookie-parser';
import voteParticipationRoutes from './routes/voteParticipationRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// on initialise CORS
app.use(cors({
  //Origin lui donnée le site autorisés
  // à accéder à l'API
  //"origin": "*",
  "origin": 'http://localhost:5173',
  //Les différentes méthodes autorisées pour les requêtes
  "methods": "*",
  //et les credentials pour les cookies etc...
  credentials: true,
}));

app.use(authRoutes)
app.use(routerChallenges)
app.use(GamesRoutes)
app.use(participationRoutes)
app.use(voteParticipationRoutes)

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
