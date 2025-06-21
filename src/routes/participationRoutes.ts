import { Router } from 'express';
import {
  createParticipation,
  getAllParticipations,
  getParticipationById,
} from '../controllers/participationController';
import { sanitizer } from '../utils/sanitizer';
import { authenthicateAndCsrf } from '../../middlewares/auth';

const router = Router();

/**
 * POST /participation/create
 * @summary Create a new participation
 * @tags Participation
 * @param {ParticipationAttributes} request.body.required - Participation data
 * @return {ParticipationAttributes} 200 - Participation successfully created - application/json
 */
router.post('/participation/create', authenthicateAndCsrf, sanitizer, createParticipation);

/**
 * GET /participations
 * @summary Retrieve all participations
 * @tags Participation
 * @return {ParticipationAttributes[]} 200 - List of participations - application/json
 */
router.get('/participations', getAllParticipations);

/**
 * GET /participations/{id}
 * @summary Retrieve a participation by ID
 * @tags Participation
 * @param {number} id.path.required - Participation ID
 * @return {ParticipationAttributes} 200 - Participation found - application/json
 * @return {object} 404 - Participation not found - application/json
 */
router.get('/participations/:id', getParticipationById);

export default router;
