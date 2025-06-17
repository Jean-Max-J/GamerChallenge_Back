import express from 'express';
import { authenticate } from '../../middlewares/auth';
import {
  login,
  refreshAccessToken,
  signUp,
  activateAccount,
  logout,
} from '../controllers/AuthController';
import { sanitizer } from '../utils/sanitizer';

const router = express.Router();

router.post('/login', login);
router.post('/signup', sanitizer, signUp);
router.post('/logout', authenticate, logout);

router.get('/verify/:token', activateAccount);
router.post('/refreshToken', refreshAccessToken);

export default router;
