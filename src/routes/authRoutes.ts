import express from 'express';
import { authenticate } from '../../middlewares/auth';
import {
  login,
  refreshAccessToken,
  signUp,
  activateAccount,
  logout,
  forgotPassword,
  resetPassword,
} from '../controllers/AuthController';
import { testLastActivationUrl } from '../services/nodemailer';
import { sanitizer } from '../utils/sanitizer';

const router = express.Router();

/**
 * POST /login
 * @summary Login api endpoint
 * @tags Authenthification
 * @param {object} request.body.required - application/json
 * @return {object} 200 - Success response - application/json
 * @return {object} 401 - Invalid credentials - application/json
 * @example request - application/json
 * {
 *   "email": "user@example.com",
 *   "password": "yourpassword"
 * }
 * @example response - 200 - application/json
 * {
 *   "accessToken": "JWT access token",
 *   "refreshToken": "JWT refresh token"
 * }
 */
router.post('/login', login);

/**
 * POST /signup
 * @summary Signup api endpoint
 * @tags Authenthification
 * @param {object} request.body.required - application/json
 * @return {object} 201 - User created successfully - application/json
 * @return {object} 400 - Validation error - application/json
 * @example request - application/json
 * {
 *   "firstname": "yourfirstname",
 *   "lastname": "yourlastname"
 *   "email": "user@example.com",
 *   "password": "yourpassword",
 *   "username": "yourusername",
 *   "passwordConfirm": "yourpassword"
 * }
 * @example response - 201 - application/json
 * {
 *   "message": "Success message"
 * }
 */
router.post('/signup', sanitizer, signUp);

/**
 * POST /logout
 * @summary Logout api endpoint
 * @tags Authenthification
 * @param {object} request.body.optional - application/json
 * @return {object} 200 - Logout successful - application/json
 * @return {object} 401 - Unauthorized - application/json
 * @example request - application/json
 * {}
 * @example response - 200 - application/json
 * {
 *   "message": "Success message"
 * }
 */
router.post('/logout', authenticate, logout);

/**
 * GET /verify/{token}
 * @summary Verify Token api endpoint
 * @tags Authenthification
 * @param {string} token.path.required - Token to verify
 * @return {object} 200 - Account activated - application/json
 * @return {object} 400 - Invalid or expired token - application/json
 * @example request - application/json
 * {}
 * @example response - 200 - application/json
 * {
 *   "message": "Success message"
 * }
 */
router.get('/verify/:token', activateAccount);

/**
 * POST /refreshToken
 * @summary Refresh token api endpoint
 * @tags Authenthification
 * @param {object} request.body.required - application/json
 * @return {object} 200 - New tokens - application/json
 * @return {object} 401 - Invalid refresh token - application/json
 * @example request - application/json
 * {
 *   "refreshToken": "your-refresh-token"
 * }
 * @example response - 200 - application/json
 * {
 *   "accessToken": "New JWT access token",
 *   "refreshToken": "New JWT refresh token"
 * }
 */
router.post('/refreshToken', refreshAccessToken);

if (process.env.ENABLE_TEST_ROUTE === 'true') {
  router.get('/test/lastActivationUrl', testLastActivationUrl);
}

/**
 * POST /forgot-password
 * @summary Demande de réinitialisation du mot de passe
 * @tags Authenthification
 * @param {object} request.body.required - application/json
 * @param {string} request.body.email.required - Email de l'utilisateur
 * @return {object} 200 - Email envoyé ou message générique - application/json
 * @return {object} 500 - Erreur serveur - application/json
 * @example request - application/json
 * {
 *   "email": "user@example.com"
 * }
 * @example response - 200 - application/json
 * {
 *   "message": "Email de reinitialisation envoyé"
 * }
 */
router.post('/forgot-password', forgotPassword);

/**
 * POST /reset-password/{token}
 * @summary Réinitialisation du mot de passe via un token
 * @tags Authenthification
 * @param {string} token.path.required - Token de réinitialisation
 * @param {object} request.body.required - application/json
 * @param {string} request.body.password.required - Nouveau mot de passe
 * @return {object} 200 - Mot de passe réinitialisé avec succès - application/json
 * @return {object} 400 - Token expiré ou validation du mot de passe échouée - application/json
 * @return {object} 404 - Token invalide ou utilisateur non trouvé - application/json
 * @return {object} 500 - Erreur serveur - application/json
 * @example request - application/json
 * {
 *   "password": "NouveauMotDePasse123!"
 * }
 * @example response - 200 - application/json
 * {
 *   "message": "Mot de passe reinitialisé",
 *   "status": 200
 * }
 */
router.post('/reset-password/:token', resetPassword);

export default router;
