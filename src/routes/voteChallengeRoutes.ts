import { Router } from 'express';
import { voteChallenge, getAllVotesChallenge } from '../controllers/voteChallengeController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

router.post('/voteChallenge', sanitizer, voteChallenge);
router.get('/getvoteChallenge', getAllVotesChallenge);

export default router;
