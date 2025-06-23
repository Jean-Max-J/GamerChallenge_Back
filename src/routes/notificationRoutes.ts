import { Router } from 'express';
import { getAllNotifications, deleteNotification } from '../controllers/notificationController';
import { authenthicateAndCsrf, authenticate } from '../../middlewares/auth';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

router.get('/notifications', authenticate, sanitizer, getAllNotifications);

router.delete('/notification/:id', authenthicateAndCsrf, sanitizer, deleteNotification);

export default router;
