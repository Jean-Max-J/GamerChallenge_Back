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
import { getMessagesForGroup } from '../controllers/groupMessageController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

router.get('/groups', getAllGroups);

router.post('/groups/create', authenticate, createGroup);

router.post('/groups/:groupId/join', authenticate, joinGroup);

router.post('/groups/:groupId/leave', authenticate, leaveGroup);

router.get('/groups/me', authenticate, getUserGroups);

router.get('/groups/:groupId', getGroupById);

router.get('/groups/:groupId/members', getGroupMembers);

router.get('/groups/:groupId/messages', authenticate, sanitizer, getMessagesForGroup);

export default router;
