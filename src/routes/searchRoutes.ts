import { Router } from 'express';
import { searchByQuery } from '../controllers/searchController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

/**
 * GET /search
 * @summary Search across challenges, games, and users
 * @tags Search
 * @param {string} query.query.required - Search term to look up
 * @return {object} 200 - Successful search response - application/json
 * @return {SearchResult} 200 - List of matching query search
 * @example response - 200 - application/json
 * {
 *   "challenges": [
 *     {
 *       "id": 1,
 *       "title": "Challenge 1",
 *       "slug": "challenge-1",
 *       "description": "Challenge description",
 *       "rules": "The rules",
 *       "creationDate": "2024-06-01T00:00:00.000Z",
 *       "user_id": 5,
 *       "game_id": 2
 *     }
 *   ],
 *   "games": [
 *     {
 *       "id": 1,
 *       "name": "Game 1",
 *       "slug": "game-1",
 *       "synopsis": "Mass Effect forever <3",
 *       "release_date": "2024-01-01T00:00:00.000Z",
 *       "editor": "Some editor",
 *       "developper": "Some dev",
 *       "game_cover": "https://example.com/image.jpg"
 *     }
 *   ],
 *   "users": [
 *     {
 *       "id": 2,
 *       "username": "player",
 *       "firstname": "Toto",
 *       "lastname": "Tata",
 *       "avatar": "https://example.com/avatar.jpg",
 *       "email": "tototata@example.com",
 *       "is_verified": true,
 *       "verificationToken": "some-illisible-token",
 *       "password": "hashed-password",
 *       "created_at": "2024-01-01T00:00:00.000Z",
 *       "updated_at": "2024-05-01T00:00:00.000Z"
 *     }
 *   ]
 * }
 */

router.get('/search', sanitizer, searchByQuery);

export default router;
