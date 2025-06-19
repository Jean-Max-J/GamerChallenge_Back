import { Request, Response } from 'express';
import { Participation, User } from '../models/Associations';
import { VoteParticipation } from '../models/VoteParticipation';

const voteParticipationController = {
  async createVote(req: Request, res: Response) {
    try {
      const { user_id, participation_id, date_vote } = req.body;

      const newVote = await VoteParticipation.create({
        user_id,
        participation_id,
        date_vote,
      });

      res.status(201).json(newVote);
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la création', error });
    }
  },

  async findAll(_req: Request, res: Response) {
    try {
      const votes = await VoteParticipation.findAll({
        include: [{ model: User }, { model: Participation }],
      });
      res.status(200).json(votes);
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la récupération', error });
    }
  },
};

export default voteParticipationController;
