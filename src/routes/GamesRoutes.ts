import express from 'express';
import { GameController } from '../controllers/gameController';
import { sanitizer } from '../utils/sanitizer';

const router = express.Router();

/**
 * GET /games
 * @summary Retrieve the full list of games
 * @tags Games
 * @return {GameAttributes[]} 200 - All games successfully retrieved - application/json
 * @example response - 200 - application/json
 * [
 *   {
 *     "id": 1,
 *     "name": "Game 1",
 *     "slug": "game-1",
 *     "synopsis": "Game synopsis",
 *     "release_date": "2024-01-01T00:00:00.000Z",
 *     "editor": "Game Editor",
 *     "developper": "Game Developer",
 *     "game_cover": "www.example.com/cover.jpg"
 *   },
 *   {
 *     "id": 2,
 *     "name": "Game 2",
 *     "slug": "game-2",
 *     "synopsis": "Game synopsis",
 *     "release_date": "2024-01-01T00:00:00.000Z",
 *     "editor": "Game Editor",
 *     "developper": "Game Developer",
 *     "game_cover": "www.example.com/cover.jpg"
 *   }
 * ]
 */
router.get('/games', GameController.getAllGames);

/**
 * GET /games/{slug}
 * @summary Retrieve a single game by its slug
 * @tags Games
 * @param {string} slug.path.required - The slug of the game to retrieve
 * @return {GameAttributes} 200 - Game successfully retrieved - application/json
 * @return {object} 404 - Game not found - application/json
 */
router.get('/games/:slug', GameController.getGameBySlug);

/**
 * POST /games/create
 * @summary Create a new game
 * @tags Games
 * @param {GameAttributes} request.body.required - Game data
 * @return {GameAttributes} 200 - Game successfully created - application/json
 * @example request - application/json
 * {
 *   "name": "New Game",
 *   "slug": "new-game",
 *   "synopsis": "Game synopsis",
 *   "release_date": "2024-01-01T00:00:00.000Z",
 *   "editor": "Game Editor",
 *   "developper": "Game Developer",
 *   "game_cover": "www.example.com/cover.jpg"
 * }
 * @example response - 200 - application/json
 * {
 *   "id": 1,
 *   "name": "New Game",
 *   "slug": "new-game",
 *   "synopsis": "Game synopsis",
 *   "release_date": "2024-01-01T00:00:00.000Z",
 *   "editor": "Game Editor",
 *   "developper": "Game Developer",
 *   "game_cover": "www.example.com/cover.jpg"
 * }
 */
router.post('/games/create', sanitizer, GameController.createGame);

/**
 * PUT /games/{id}
 * @summary Update an existing game
 * @tags Games
 * @param {number} id.path.required - The ID of the game to update
 * @param {GameAttributes} request.body.required - Updated game data
 * @return {GameAttributes} 200 - Game successfully updated - application/json
 * @return {object} 404 - Game not found - application/json
 * @example request - application/json
 * {
 *   "name": "Updated Game",
 *   "slug": "updated-game",
 *   "synopsis": "Updated synopsis",
 *   "release_date": "2024-01-01T00:00:00.000Z",
 *   "editor": "Updated Editor",
 *   "developper": "Updated Developer",
 *   "game_cover": "updated-www.example.com/cover.jpg"
 * }
 * @example response - 200 - application/json
 * {
 *   "id": 1,
 *   "name": "Updated Game",
 *   "slug": "updated-game",
 *   "synopsis": "Updated synopsis",
 *   "release_date": "2024-01-01T00:00:00.000Z",
 *   "editor": "Updated Editor",
 *   "developper": "Updated Developer",
 *   "game_cover": "updated-www.example.com/cover.jpg"
 * }
 */
router.put('/games/:id', sanitizer, GameController.updateGame);

/**
 * DELETE /games/{id}
 * @summary Delete an existing game
 * @tags Games
 * @param {number} id.path.required - The ID of the game to delete
 * @return {object} 200 - Game successfully deleted - application/json
 * @return {object} 404 - Game not found - application/json
 */
router.delete('/games/:id', GameController.deleteGame);

export default router;
