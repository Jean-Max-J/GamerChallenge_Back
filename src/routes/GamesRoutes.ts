import express from 'express';
import {GameController} from '../controllers/gameController';

const router = express.Router();


router.get('/games', GameController.getAllGames);
router.get('/games/:slug', GameController.getGameBySlug);
router.post('/games/create', GameController.createGame);
router.put('/games/:id', GameController.updateGame);
router.delete('/games/:id', GameController.deleteGame);

export default router;


