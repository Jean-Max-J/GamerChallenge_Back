import express from 'express';
import { authenticate } from '../../middlewares/auth';
import { checkFollow, addFollow, removeFollow } from '../controllers/followController';

const router = express.Router();

router.post('/follow', authenticate, addFollow);

router.delete('/follow/:following_id', authenticate, removeFollow);

router.get('/follow/check/:following_id', authenticate, checkFollow);

export default router;
