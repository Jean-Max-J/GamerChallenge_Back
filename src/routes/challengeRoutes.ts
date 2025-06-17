import { Router } from 'express';
import {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} from '../controllers/challengeController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

router.post('/challenges/create', sanitizer, createChallenge);
router.get('/challenges', getAllChallenges);
router.get('/challenges/:id', getChallengeById);
router.put('/challenge/:id', sanitizer, updateChallenge);
router.delete('/delete/:id', deleteChallenge);

export default router;
