import { Request, Response } from 'express';
import { Genre } from '../models/Associations';

export const getAllGenres = async (_req: Request, res: Response) => {
  try {
    const genres = await Genre.findAll();

    res.status(200).json(genres);
    return;
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
    return;
  }
};
