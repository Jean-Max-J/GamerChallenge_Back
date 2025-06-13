import express from 'express';
import sequelize from './configs/sequelize'; // ✅ ton fichier de config Sequelize
import dotenv from 'dotenv';
import routerChallenges from './routes/challengeRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (_, res) => {
  res.send('Test');
});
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
