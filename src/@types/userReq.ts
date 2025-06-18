import { UserToken } from './userToken';
import type { JwtPayload } from 'jsonwebtoken';

// export interface reqUser extends JwtPayload, UserToken {}

declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}
