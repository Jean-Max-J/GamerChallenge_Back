import { Router } from 'express';
import { commentController } from '../controllers/commentController';
import { authenthicateAndCsrf } from '../../middlewares/auth';

const router = Router();
/**
 * PUT /comments
 * @summary Ajouter un commentaire
 * @tags Commentaires
 * @param {object} request.body - Les nouvelles données du challenge
 * @return {object} 200 - Commentaire ajoutés avec succés - application/json
 */
router.post('/comments', authenthicateAndCsrf, (req, res) => {
  commentController.createComment(req, res).then();
});

/**
 * PUT /comments/:challenge_id
 * @summary Mettre à jour un commentaire existant
 * @tags Commentaires
 * @param {string} id.path - L'identifiant du challenge à mettre à jour
 * @param {object} request.body - Les nouvelles données du challenge
 * @return {object} 200 - Commentaire recuperés du challenge associés - application/json
 */
router.get('/comments/:challenge_id', (req, res) => {
  commentController.getCommentsByChallenge(req, res).then();
});

/**
 * PUT /comments/:id
 * @summary Mettre à jour un commentaire existant
 * @tags Commentaires
 * @param {string} id.path - L'identifiant du challenge à mettre à jour
 * @param {object} request.body - Les nouvelles données du challenge
 * @return {object} 200 - Commentaire supprimés avec succès - application/json
 */
router.delete('/comments/:id', authenthicateAndCsrf, (req, res) => {
  commentController.deleteComment(req, res).then();
});

/**
 * PUT /comments/:id
 * @summary Mettre à jour un commentaire existant
 * @tags Commentaires
 * @param {string} id.path - L'identifiant du challenge à mettre à jour
 * @param {object} request.body - Les nouvelles données du challenge
 * @return {object} 200 - Commentaire modifiés avec succès - application/json
 */
router.put('/comments/:id', authenthicateAndCsrf, (req, res) => {
  commentController.updateComment(req, res).then();
});

export default router;
