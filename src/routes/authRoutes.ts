import { login, logout, refreshAccessToken, signUp } from '../controllers/AuthController';
import express from 'express';
import { authenticate } from '../../middlewares/auth';

const router = express.Router();

router.post('/login', login);
router.post('/signup', signUp);

router.post('/refreshToken', refreshAccessToken);

router.post('/logout', authenticate, logout);

export default router;
