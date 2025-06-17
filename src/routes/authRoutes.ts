import express from 'express';
import { authenticate } from '../../middlewares/auth';
import { login, refreshAccessToken, signUp, activateAccount, logout } from "../controllers/AuthController";


const router = express.Router();

router.post('/login', login);
router.post('/signup', signUp);
router.post('/logout', authenticate, logout);

router.get('/verify/:token', activateAccount);
router.post('/refreshToken', refreshAccessToken);


export default router;
