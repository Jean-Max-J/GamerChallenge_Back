import { Group } from '../models/Associations';

export type UserAttributes = {
  id?: number;
  username: string;
  firstname: string;
  lastname: string;
  avatar: string;
  stream: string;
  email: string;
  is_verified: boolean;
  verificationToken: string;
  password: string;
  resetToken?: string;
  resetTokenExpiry?: Date;
  created_at?: Date;
  updated_at?: Date;
  groups?: Group[];
};
