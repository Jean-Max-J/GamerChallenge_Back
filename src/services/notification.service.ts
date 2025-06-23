import { Notification } from '../models/Notification';

export function createNotification(follower_id: number, followed_id: number, content: string) {
  try {
    const notification = Notification.create({ follower_id, followed_id, content, is_read: false });
    return notification;
  } catch (error) {
    console.error(error);
    return null;
  }
}
