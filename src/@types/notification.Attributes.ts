export type NotificationAttributes = {
  id?: number;
  follower_id: number;
  followed_id: number;
  content: string;
  is_read: boolean;
  created_at?: Date;
  updated_at?: Date;
};
