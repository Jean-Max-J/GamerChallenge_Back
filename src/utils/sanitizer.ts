import type { NextFunction, Request, Response } from 'express';

export const sanitizer = (req: Request, _res: Response, next: NextFunction) => {
  if (req.body && typeof req.body === 'object') {
    sanitizeObject(req.body);
  }
  if (req.query && typeof req.query === 'string') {
    sanitizeString(req.query);
  }
  if (req.query && Array.isArray(req.query)) {
    sanitizeArray(req.query);
  }
  next();
};

const sanitizeObject = (obj: Record<string, string>) => {
  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      obj[key] = sanitizeString(obj[key]);
    }
  }
  return obj;
};

const sanitizeString = (str: string) => {
  return str.trim().replace(/[<>"'`&]/g, '');
};

const sanitizeArray = (arr: string[]) => {
  return arr.map((item) => sanitizeString(item));
};
