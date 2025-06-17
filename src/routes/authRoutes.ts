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

/**
 * POST /login
 * @summary Login api endpoint
 * @tags Authenthification
 * @return {object} 200 - success response - application/json
 */
router.post('/login', login);

/**
 * POST /signup
 * @summary Signup api endpoint
 * @tags Authenthification
 * @return {array<void>} 200 - success response - application/json
 */
router.post('/signup', sanitizer, signUp);

/**
 * POST /logout
 * @summary Logout api endpoint
 * @tags Authenthification
 * @return {array<void>} 200 - success response - application/json
 */
router.post('/logout', authenticate, logout);

/**
 * GET /verify/{token}
 * @summary Verify Token api endpoint
 * @tags Authenthification
 * @param {string} token.path.required - token to verify
 * @return {object} 200 - success response - application/json
 */
router.get('/verify/:token', activateAccount);

/**
 * POST /refreshToken
 * @summary Refresh token api endpoint
 * @tags Authenthification
 * @return {array<void>} 200 - success response - application/json
 */
router.post('/refreshToken', refreshAccessToken);

export default router;
