import { Router } from 'express';
import { commentController } from '../controllers/commentController';
import { authenthicateAndCsrf } from '../../middlewares/auth';

const router = Router();

router.post('/comments',authenthicateAndCsrf, (req, res) => {
  commentController.createComment(req, res).then();
});

router.get('/comments/:challenge_id',authenthicateAndCsrf, (req, res) => {
  commentController.getCommentsByChallenge(req, res).then();
});

router.delete('/comments/:id', authenthicateAndCsrf, (req, res) => {
  commentController.deleteComment(req, res).then();
});

router.put('/comments/:id',authenthicateAndCsrf,  (req, res) => {
  commentController.updateComment(req, res).then();
});

export default router;
