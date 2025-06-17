import { Router } from 'express';
import {
  createParticipation,
  getAllParticipations,
  getParticipationById,
} from '../controllers/participationController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

/**
 * PUT /participation/create
 * @summary Crée une participation
 * @tags Participation
 * @param {object} request.body - Les données de la participation
 * @return {object} 200 - Création de la participation reussi - application/json
 */
router.post('/participation/create', sanitizer, createParticipation);
router.get('/participations', getAllParticipations);
router.get('/participations/:id', getParticipationById);

export default router;
