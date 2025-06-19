import { Request, Response } from 'express';
import { VoteChallenge, User, Challenge } from '../models/Associations';
import { VoteChallengeAttributes } from '../@types/voteChallengeAttributes';

// Créer un vote pour un challenge
export const submiteVote = async (req: Request, res: Response) => {
  try {
    const { challenge_id } = req.body;
    const user_id = req.userId;

    const existingVote = await VoteChallenge.findOne({ where: { user_id, challenge_id } });
    console.log(user_id);
    if (user_id === undefined) {
      res.status(401).json('Erreur vous devez vous connecter');
    }
    if (existingVote) {
      res.status(400).json({ message: 'Vous avez déjà voté pour ce challenge.' });
      return;
    }

    const submitVote = await VoteChallenge.create({
      user_id,
      challenge_id,
    } as VoteChallengeAttributes);

    res.status(201).json({ message: 'Vote enregistré !', vote: submitVote });
    return;
  } catch (error: any) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      res.status(400).json({ message: 'Vous avez déjà voté pour ce challenge.' });
      return;
    }
    res.status(500).json({ message: error.message });
    return;
  }
};

// Voir tous les votes
export const getAllVotesChallenge = async (_req: Request, res: Response) => {
  try {
    const votes = await VoteChallenge.findAll({
      include: [{ model: User }, { model: Challenge }],
    });

    res.status(200).json(votes);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
