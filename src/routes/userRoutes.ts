import express from 'express';
import {
  deleteUserById,
  getCurrentUser,
  UpdateProfil,
  getAllUsers,
  getUserByUsername,
} from '../controllers/UserController';
import { authenthicateAndCsrf, authenticate } from '../../middlewares/auth';

const router = express.Router();

router.delete('/user/:id', authenthicateAndCsrf, deleteUserById);
router.get('/user/profile', authenticate, getCurrentUser);
router.patch('/user/profil/update', authenthicateAndCsrf, UpdateProfil); // pas besoin de récupèrer l'id (il est recuperé via les cookies)
router.get('/users', getAllUsers);
router.get('/users/:username', getUserByUsername);

export default router;
