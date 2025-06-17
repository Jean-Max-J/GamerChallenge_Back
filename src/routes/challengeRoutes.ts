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

/**
 * POST /challenges/create
 * @summary Créer un nouveau challenge
 * @tags Challenges
 * @param {object} request.body - Les données du challenge à créer
 * @return {object} 201 - Challenge créé avec succès - application/json
 */
router.post('/challenges/create', sanitizer, createChallenge);

/**
 * POST /challenges/
 * @summary Endpoint de l'API des challenges
 * @tags Challenges
 * @return {array<{Challenge{id, name,}}>} 200 - réponse réussie - application/json
 */
router.get('/challenges', getAllChallenges);

/**
 * GET /challenges/:id
 * @summary Récupérer un challenge par son identifiant
 * @tags Challenges
 * @param {string} id.path - L'identifiant du challenge
 * @return {object} 200 - Challenge trouvé - application/json
 */
router.get('/challenges/:id', getChallengeById);

/**
 * PUT /challenge/:id
 * @summary Mettre à jour un challenge existant
 * @tags Challenges
 * @param {string} id.path - L'identifiant du challenge à mettre à jour
 * @param {object} request.body - Les nouvelles données du challenge
 * @return {object} 200 - Challenge mis à jour avec succès - application/json
 */
router.put('/challenge/:id', sanitizer, updateChallenge);

/**
 * DELETE /delete/:id
 * @summary Supprimer un challenge par son identifiant
 * @tags Challenges
 * @param {string} id.path - L'identifiant du challenge à supprimer
 * @return {object} 200 - Challenge supprimé avec succès - application/json
 */
router.delete('/delete/:id', deleteChallenge);

export default router;
