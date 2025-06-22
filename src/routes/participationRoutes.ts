import { Router } from 'express';
import {
  createParticipation,
  deleteParticipation,
  getAllParticipations,
  getParticipationById,
  updateParticipation,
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
 * PUT /participation/{id}
 * @summary Met à jour une participation existante
 * @tags Participation
 * @param {string} id.path.required - ID de la participation à mettre à jour
 * @param {object} request.body.required - Données à mettre à jour
 * @param {string} request.body.video_url.required - URL de la vidéo
 * @param {number} request.body.challenge_id.required - ID du challenge associé
 * @param {number} request.body.participation_id.required - ID de la participation
 * @return {ParticipationAttributes} 200 - Participation mise à jour - application/json
 * @return {object} 400 - Requête invalide ou participation non mise à jour - application/json
 * @return {object} 404 - Utilisateur, challenge ou participation introuvable - application/json
 * @return {object} 500 - Erreur serveur - application/json
 */
router.put('/participation/:id', authenthicateAndCsrf, sanitizer, updateParticipation);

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

/**
 * DELETE /participation/delete
 * @summary Delete a participation
 * @tags Participation
 * @param {number} id.path.required - Participation ID
 * @return {object} 200 - Participation deleted successfully - application/json
 * @return {object} 404 - Participation not found - application/json
 */
router.delete('/participation/:id', authenthicateAndCsrf, sanitizer, deleteParticipation);

export default router;
