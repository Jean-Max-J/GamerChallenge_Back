import { Router } from 'express';
import {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} from '../controllers/challengeController';
import { sanitizer } from '../utils/sanitizer';
import { authenthicateAndCsrf } from '../../middlewares/auth';

const router = Router();

/**
 * POST /challenges/create
 * @summary Create a new challenge, the slug is automatically created
 * @tags Challenges
 * @param {ChallengeAttributes} request.body.required - Challenge data
 * @return {ChallengeAttributes} 201 - Challenge successfully created - application/json
 * @example request - application/json
 * {
 *   "title": "New Challenge",
 *   "description": "A description",
 *   "rules": "The rules",
 *   "creationDate": "2024-01-01T00:00:00.000Z",
 *   "user_id": "1",
 *   "game_id": "3"
 * }
 * @example response - 201 - application/json
 * {
 *   "id": "3",
 *   "title": "New Challenge",
 *   "slug": "new-challenge",
 *   "description": "A description",
 *   "rules": "The rules",
 *   "creationDate": "2024-01-01T00:00:00.000Z",
 *   "user_id": "1",
 *   "game_id": "3"
 * }
 */
router.post('/challenges/create', authenthicateAndCsrf, sanitizer, createChallenge);

/**
 * GET /challenges
 * @summary Retrieve all challenges
 * @tags Challenges
 * @return {ChallengeAttributes[]} 200 - List of challenges - application/json
 * @example response - 200 - application/json
 * [
 *   {
 *     "id": "1",
 *     "title": "Challenge 1",
 *     "slug": "challenge-1",
 *     "description": "A description",
 *     "rules": "The rules",
 *     "creationDate": "2024-01-01T00:00:00.000Z",
 *     "user_id": "1",
 *     "game_id": "3"
 *   },
 *   {
 *     "id": "2",
 *     "title": "Challenge 2",
 *     "slug": "challenge-2",
 *     "description": "A description",
 *     "rules": "The rules",
 *     "creationDate": "2024-01-01T00:00:00.000Z",
 *     "user_id": "2",
 *     "game_id": "5"
 *   }
 * ]
 */
router.get('/challenges', getAllChallenges);

/**
 * GET /challenges/{id}
 * @summary Retrieve a challenge by its ID
 * @tags Challenges
 * @param {string} id.path.required - The ID of the challenge
 * @return {object} 200 - Challenge found - application/json
 * @return {object} 404 - Challenge not found - application/json
 * @example response - 200 - application/json
 * {
 *   "id": "1",
 *   "title": "Challenge 1",
 *   "slug": "challenge-1",
 *   "description": "A description",
 *   "rules": "The rules",
 *   "creationDate": "2024-01-01T00:00:00.000Z",
 *   "user_id": "1",
 *   "game_id": "3"
 * }
 */
router.get('/challenges/:id', getChallengeById);

/**
 * PUT /challenge/{id}
 * @summary Update an existing challenge - the slug is automatically recreated
 * @tags Challenges
 * @param {string} id.path.required - The ID of the challenge to update
 * @param {ChallengeAttributes} request.body.required - Challenge data
 * @return {ChallengeAttributes} 200 - Challenge successfully updated - application/json
 * @return {object} 404 - Challenge not found - application/json
 * @example request - application/json
 * {
 *   "title": "Updated Challenge",
 *   "description": "New description"
 * }
 * @example response - 200 - application/json
 * {
 *   "id": "1",
 *   "title": "Updated Challenge",
 *   "slug": "challenge-1",
 *   "description": "New description",
 *   "rules": "The rules",
 *   "creationDate": "2024-01-01T00:00:00.000Z",
 *   "user_id": "1",
 *   "game_id": "3"
 * }
 */
router.put('/challenge/:id', sanitizer, updateChallenge);

/**
 * DELETE /delete/{id}
 * @summary Delete a challenge by its ID
 * @tags Challenges
 * @param {string} id.path.required - The ID of the challenge to delete
 * @return {object} 200 - Challenge successfully deleted - application/json
 * @return {object} 404 - Challenge not found - application/json
 * @example response - 200 - application/json
 * {
 *   "message": "Challenge successfully deleted"
 * }
 */
router.delete('/delete/:id', deleteChallenge);

export default router;
