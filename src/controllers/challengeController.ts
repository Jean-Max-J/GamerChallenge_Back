import { Request, Response } from 'express';
import {
  Challenge,
  User,
  Game,
  Participation,
  VoteChallenge,
  VoteParticipation,
  Comment,
} from '../models/Associations';

export const createChallenge = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, game_id, rules } = req.body;
    const user_id = req.userId;

    if (!user_id) {
      res.status(500).json('User introuvable');
      return;
    }
    const newChallenge = await Challenge.create({
      title,
      description,
      rules,
      slug: title.toLowerCase().replace(/\s+/g, '-'),
      creationDate: new Date(),
      user_id,
      game_id,
    });

    res.status(201).json(newChallenge);
    return;
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
    return;
  }
};

export const getAllChallenges = async (_req: Request, res: Response) => {
  try {
    const challenges = await Challenge.findAll({
      include: [
        { model: User, attributes: ['id', 'username'] },
        { model: Game },
        { model: Participation, include: [{ model: VoteParticipation }] },
        { model: VoteChallenge },
      ],
    });
    res.status(200).json(challenges);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getChallengeById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id;

    if (!id) {
      res.status(404).json('Challenge introuvable');
      return;
    }

    const challenge = await Challenge.findByPk(id?.toString(), {
      include: [
        { model: User },
        { model: Game },
        { model: Participation, include: [{ model: VoteParticipation }, { model: User }] },
        { model: VoteChallenge },
        { model: Comment, include: [{ model: User, attributes: ['username'] }] },
      ],
    });
    if (!challenge) {
      res.status(404).json({ message: 'Challenge not found' });
      return;
    }

    res.status(200).json(challenge);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateChallenge = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, rules, game_id } = req.body;

    const challenge = await Challenge.findByPk(Number(id));
    if (!challenge) {
      res.status(404).json({ message: 'Challenge not found' });
      return;
    }

    await challenge.update({
      title,
      description,
      rules,
      slug: title.toLowerCase().replace(/\s+/g, '-'),
      game_id,
    });

    res.status(200).json(challenge);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteChallenge = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const challenge = await Challenge.findByPk(Number(id));

    if (!challenge) {
      res.status(404).json({ message: 'Challenge not found' });
      return;
    }
    await challenge.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
