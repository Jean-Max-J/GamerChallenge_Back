
import { login, refreshAccessToken, signUp } from "../controllers/AuthController";
import express from "express";
import { authenticate, authenthicateAndCsrf } from '../../middlewares/auth';
import { deleteUserById, getCurrentUser, logout } from "../controllers/UserController";

const authRoutes = express.Router();

authRoutes.post('/login', login);
authRoutes.post('/signup', signUp)

authRoutes.post('/refreshToken', refreshAccessToken);

authRoutes.delete('/user/:id', authenthicateAndCsrf, deleteUserById);
authRoutes.get('/user/profile', authenticate, getCurrentUser);
authRoutes.post('/logout', authenticate, logout);

export default authRoutes;