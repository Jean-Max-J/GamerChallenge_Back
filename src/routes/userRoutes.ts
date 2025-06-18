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

/**
 * DELETE /user/{id}
 * @summary Delete a user by ID
 * @tags User
 * @param {number} id.path.required - User ID to delete
 * @security bearerAuth
 * @return {object} 204 - User deleted successfully
 * @return {object} 404 - User not found
 */
router.delete('/user/:id', authenthicateAndCsrf, deleteUserById);

/**
 * GET /user/profile
 * @summary Get the currently authenticated user's profile
 * @tags User
 * @security bearerAuth
 * @return {UserAttributes} 200 - Current user profile
 * @return {object} 401 - Unauthorized
 */
router.get('/user/profile', authenticate, getCurrentUser);

/**
 * PATCH /user/profil/update
 * @summary Update the current user's profile (ID retrieved from auth cookies)
 * @tags User
 * @security bearerAuth
 * @param {UserAttributes} request.body.required - Updated user profile data
 * @return {UserAttributes} 200 - Profile updated successfully
 * @return {object} 400 - Invalid input data
 */
router.patch('/user/profil/update', sanitizer, authenthicateAndCsrf, UpdateProfil);

/**
 * GET /users
 * @summary Get a list of all users
 * @tags User
 * @return {Array<UserAttributes>} 200 - List of users
 */
router.get('/users', getAllUsers);

/**
 * GET /users/search
 * @summary Search users by username
 * @tags User
 * @param {string} username.query.required - Username to search for
 * @return {Array<UserAttributes>} 200 - Users matching the username
 */
router.get('/users/search', getUserByUsername);
/**
 * GET /user/me
 * @summary Get user info by user ID from cookie
 * @tags User
 * @security bearerAuth
 * @return {UserAttributes} 200 - User info
 * @return {object} 401 - Unauthorized
 */
router.get('/user/me', authenticate, getCurrentUser);

export default router;
