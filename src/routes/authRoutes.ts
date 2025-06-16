
import { login, refreshAccessToken, signUp, activateAccount } from "../controllers/AuthController";
import express from "express";
import { authenticate, authenthicateAndCsrf } from '../../middlewares/auth';
import { deleteUserById, getCurrentUser, logout, UpdateProfil } from "../controllers/UserController";

const authRoutes = express.Router();

authRoutes.post('/login', login);
authRoutes.post('/signup', signUp)

authRoutes.get('/verify/:token', activateAccount);
authRoutes.post('/refreshToken', refreshAccessToken);

authRoutes.delete('/user/:id', authenthicateAndCsrf, deleteUserById);
authRoutes.get('/user/profile', authenticate, getCurrentUser);
authRoutes.post('/logout', authenticate, logout);
authRoutes.patch('/user/profil/update', authenthicateAndCsrf, UpdateProfil); // pas besoin de récupèrer l'id

export default authRoutes;