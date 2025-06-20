import { Request, Response } from 'express';
import { Platform } from '../models/Associations';

export const getAllPlatforms = async (_req: Request, res: Response) => {
  try {
    const platforms = await Platform.findAll();

    res.status(200).json(platforms);
    return;
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
    return;
  }
};
