import express from 'express';
import { GameController } from '../controllers/gameController';
import { sanitizer } from '../utils/sanitizer';

const router = express.Router();

/**
 * PUT /games
 * @summary Recuperer toute la liste des jeux
 * @tags Jeux
 * @return {object} 200 - Tout les jeux recuperés avec succés - application/json
 */
router.get('/games', GameController.getAllGames);

/**
 * PUT /games/:slug
 * @summary Recuperer un seul jeu via son slug
 * @tags Jeux
 * @param {string} slug.path - Le slug du jeu à recuperer
 * @return {object} 200 - Jeu reucperer avec succès - application/json
 */
router.get('/games/:slug', GameController.getGameBySlug);

/**
 * PUT /games/create
 * @summary Crée un jeu
 * @tags Jeux
 * @param {string} id.path - L'identifiant du challenge à mettre à jour
 * @param {object} request.body - Les nouvelles données du challenge
 * @return {object} 200 - Commentaire supprimés avec succès - application/json
 */
router.post('/games/create', sanitizer, GameController.createGame);

/**
 * PUT /games/:id
 * @summary Modifier un jeu existant
 * @tags jeux
 * @param {string} id.path - L'identifiant du jeu à mettre à jour
 * @param {object} request.body - Les nouvelles données du jeu
 * @return {object} 200 - Jeu modifier avec succès - application/json
 */
router.put('/games/:id', sanitizer, GameController.updateGame);

/**
 * PUT /games/:id
 * @summary Supprimer un jeu existant
 * @tags Jeux
 * @param {string} id.path - L'identifiant du jeu a supprimer
 * @return {object} 200 - Jeu supprimés avec succès - application/json
 */
router.delete('/games/:id', GameController.deleteGame);

export default router;
