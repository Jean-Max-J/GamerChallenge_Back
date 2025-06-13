import express from 'express';
import {GameController} from '../controllers/GameController';

const router = express.Router();


router.get('/games', GameController.getAllGames);
router.get('/games/slug/:slug', GameController.getGameBySlug);
router.post('/games', GameController.createGame);
router.put('/games/:id', GameController.updateGame);
router.delete('/games/:id', GameController.deleteGame);

export default router;


