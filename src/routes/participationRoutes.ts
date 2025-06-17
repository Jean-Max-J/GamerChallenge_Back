import { Router } from 'express';
import {
  createParticipation,
  getAllParticipations,
  getParticipationById,
} from '../controllers/participationController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

router.post('/participation/create', sanitizer, createParticipation);
router.get('/participations', getAllParticipations);
router.get('/participations/:id', getParticipationById);

export default router;
