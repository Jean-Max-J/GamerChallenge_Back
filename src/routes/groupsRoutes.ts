import { Router } from 'express';
import {
  createGroup,
  joinGroup,
  getUserGroups,
  getGroupMembers,
  getAllGroups,
  getGroupById,
  leaveGroup,
} from '../controllers/groupController';

import { authenticate } from '../../middlewares/auth';

const router = Router();

router.get('/groups', authenticate, getAllGroups);

router.post('/groups/create', authenticate, createGroup);

router.post('/groups/:groupId/join', authenticate, joinGroup);

router.post('/groups/:groupId/leave', authenticate, leaveGroup);

router.get('/groups/me', authenticate, getUserGroups);

router.get('/groups/:groupId', authenticate, getGroupById);

router.get('/groups/:groupId/members', authenticate, getGroupMembers);

export default router;
