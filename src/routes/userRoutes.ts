import express from 'express';
import {
  deleteUserById,
  getCurrentUser,
  UpdateProfil,
  getAllUsers,
  getUserByUsername,
} from '../controllers/UserController';
import { authenthicateAndCsrf, authenticate } from '../../middlewares/auth';
import { sanitizer } from '../utils/sanitizer';

const router = express.Router();

router.delete('/user/:id', authenthicateAndCsrf, deleteUserById);
router.get('/user/profile', authenticate, getCurrentUser);
router.patch('/user/profil/update', sanitizer, authenthicateAndCsrf, UpdateProfil); // pas besoin de récupèrer l'id (il est recuperé via les cookies)
router.get('/users', getAllUsers);
router.get('/users/search', getUserByUsername);

export default router;
