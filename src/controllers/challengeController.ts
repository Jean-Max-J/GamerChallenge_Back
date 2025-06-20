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
import { Sequelize } from 'sequelize';

export const createChallenge = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, game_id, rules } = req.body;
    const user_id = req.userId;

    if (!title || !description || !rules) {
      res.status(400).json({ message: "Veuillez remplir tout les champs" });
      return;
    }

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

export const getAllChallenges = async (req: Request, res: Response) => {
  try {
     const {
        sort = 'title',
        order = 'ASC',
        limit = '9',
        offset = '0',
        random,
      } = req.query;
       const parsedLimit = parseInt(limit as string);
      const parsedOffset = parseInt(offset as string);

    const {count, rows : challenges} = await Challenge.findAndCountAll({
      include: [
        { model: User, attributes: ['id', 'username'] },
        { model: Game },
        { model: Participation, include: [{ model: VoteParticipation }] },
        { model: VoteChallenge },
      ],
       order:
                //Si on demande un random dans ce cas on randomize l'ordre
                random === 'true'
                  ? Sequelize.literal('RANDOM()')
                  : [[sort as string, (order as string).toUpperCase()]],
              limit: parsedLimit,
              offset: parsedOffset,
              distinct: true,
            });
      
  
    res.status(200).json({challenges,count});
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
