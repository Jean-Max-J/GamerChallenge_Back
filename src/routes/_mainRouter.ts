// * Ici on regroupe toutes les routes pour garder le index.ts
// le "_" en debut de nom de fichier sert a le garder tout en haut de l'arborescence
import { Router } from 'express';
import authRoutes from './authRoutes';
import routerChallenges from './challengeRoutes';
import GamesRoutes from './gamesRoutes';
import participationRoutes from './participationRoutes';
import userRoutes from './userRoutes';

const router = Router();

router.use(authRoutes);
router.use(routerChallenges);
router.use(GamesRoutes);
router.use(participationRoutes);
router.use(userRoutes);

export default router;
