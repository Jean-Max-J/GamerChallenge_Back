import { Router } from 'express';
import { commentController } from '../controllers/commentController';
import { authenthicateAndCsrf } from '../../middlewares/auth';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

/**
 * POST /comments
 * @summary Add a comment
 * @tags Comments
 * @param {CommentAttributes} request.body.required - The comment data to add
 * @return {CommentAttributes} 200 - Comment successfully added - application/json
 * @example request - application/json
 * {
 *   "user_id": 1,
 *   "challenge_id": 2,
 *   "content": "Great challenge!"
 * }
 * @example response - 200 - application/json
 * {
 *   "id": 10,
 *   "user_id": 1,
 *   "challenge_id": 2,
 *   "created_at": "2024-06-01T12:00:00.000Z",
 *   "content": "Great challenge!"
 * }
 */
router.post('/comments', authenthicateAndCsrf, sanitizer, (req, res) => {
  commentController.createComment(req, res).then();
});

/**
 * GET /comments/{challenge_id}
 * @summary Get comments for a challenge
 * @tags Comments
 * @param {string} challenge_id.path.required - The challenge ID
 * @return {CommentAttributes} 200 - Comments successfully retrieved - application/json
 * @example response - 200 - application/json
 * [
 *   {
 *     "id": 10,
 *     "user_id": 1,
 *     "challenge_id": 2,
 *     "created_at": "2024-06-01T12:00:00.000Z",
 *     "content": "Great challenge!"
 *   }
 * ]
 */
router.get('/comments/:challenge_id', (req, res) => {
  commentController.getCommentsByChallenge(req, res).then();
});

/**
 * DELETE /comments/{id}
 * @summary Delete an existing comment
 * @tags Comments
 * @param {string} id.path.required - The ID of the comment to delete
 * @return {object} 200 - Comment successfully deleted - application/json
 * @return {object} 404 - Comment not found - application/json
 * @example response - 200 - application/json
 * {
 *   "message": "Comment successfully deleted"
 * }
 */
router.delete('/comments/:id', authenthicateAndCsrf, (req, res) => {
  commentController.deleteComment(req, res).then();
});

/**
 * PUT /comments/{id}
 * @summary Update an existing comment
 * @tags Comments
 * @param {string} id.path.required - The ID of the comment to update
 * @param {object} request.body.required - The new comment data
 * @return {object} 200 - Comment successfully updated - application/json
 * @return {object} 404 - Comment not found - application/json
 * @example request - application/json
 * {
 *   "content": "New comment content"
 * }
 * @example response - 200 - application/json
 * {
 *   "id": 10,
 *   "user_id": 1,
 *   "challenge_id": 2,
 *   "created_at": "2024-06-01T12:00:00.000Z",
 *   "content": "New comment content"
 * }
 */
router.put('/comments/:id', authenthicateAndCsrf, sanitizer, (req, res) => {
  commentController.updateComment(req, res).then();
});

export default router;
