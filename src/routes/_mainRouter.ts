// * Ici on regroupe toutes les routes pour garder le index.ts
// le "_" en debut de nom de fichier sert a le garder tout en haut de l'arborescence
import { Router } from 'express';
import authRoutes from './authRoutes';
import routerChallenges from './challengeRoutes';
import GamesRoutes from './GamesRoutes';
import participationRoutes from './participationRoutes';
import userRoutes from './userRoutes';
import commentRoutes from './commentRoutes';
import searchRoutes from './searchRoutes';
import followRoutes from './followRoutes';
import voteChallengeRoutes from './voteChallengeRoutes';
import voteParticipationRoutes from './voteParticipationRoutes';
import genresRoutes from './genresRoutes';
import platformsRoutes from './platformsRoutes';
import notificationRoutes from './notificationRoutes';
import groupsRoutes from './groupsRoutes';

const router = Router();

router.use(searchRoutes);
router.use(authRoutes);
router.use(notificationRoutes);
router.use(genresRoutes);
router.use(platformsRoutes);
router.use(participationRoutes);
router.use(groupsRoutes);
router.use(userRoutes);
router.use(commentRoutes);
router.use(followRoutes);
router.use(GamesRoutes);
router.use(routerChallenges);
router.use(voteChallengeRoutes);
router.use(voteParticipationRoutes);

export default router;
