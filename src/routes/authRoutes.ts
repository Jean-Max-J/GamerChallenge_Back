
import { login, signUp } from "../controllers/AuthController";
import express from "express";

const authRoutes = express.Router();

authRoutes.post('/login', login);
authRoutes.post('/signup', signUp	)

export default authRoutes;