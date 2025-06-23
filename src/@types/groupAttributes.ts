import { User } from '../models/Associations';

export type GroupAttributes = {
  id?: number;
  name: string;
  description: string;
  members?: User[];
};

export type GroupMembersAttributes = {
  id?: number;
  user_id: number | undefined;
  group_id: number;
  role: string;
};
