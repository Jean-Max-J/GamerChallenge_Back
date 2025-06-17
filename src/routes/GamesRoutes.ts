import express from 'express';
import { GameController } from '../controllers/gameController';
import { sanitizer } from '../utils/sanitizer';

const router = express.Router();

router.get('/games', GameController.getAllGames);
router.get('/games/:slug', GameController.getGameBySlug);
router.post('/games/create', sanitizer, GameController.createGame);
router.put('/games/:id', sanitizer, GameController.updateGame);
router.delete('/games/:id', GameController.deleteGame);

export default router;
