
import { login, refreshAccessToken, signUp } from "../controllers/AuthController";
import express from "express";

const authRoutes = express.Router();

authRoutes.post('/login', login);
authRoutes.post('/signup', signUp)

authRoutes.post('/refreshToken', refreshAccessToken);
export default authRoutes;