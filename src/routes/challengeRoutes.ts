import { Router } from 'express';
import {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} from '../controllers/challengeController';

const router = Router();

router.post('/challenges/create', createChallenge);
router.get('/challenges', getAllChallenges);
router.get('/challenges/:id', getChallengeById);
router.put('/challenge/:id', updateChallenge);
router.delete('/delete/:id', deleteChallenge);

export default router;
