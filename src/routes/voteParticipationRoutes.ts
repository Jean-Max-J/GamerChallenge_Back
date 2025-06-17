import { Router } from 'express';
import voteParticipationController from '../controllers/voteParticipationController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

router.post('/voteParticipation', sanitizer, voteParticipationController.createVote);
router.get('/getvoteParticipation', voteParticipationController.findAll);

export default router;
