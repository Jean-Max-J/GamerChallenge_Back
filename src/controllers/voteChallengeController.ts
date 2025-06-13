import { Request, Response } from "express";
import { VoteChallenge, User, Challenge } from "../models/Associations";
import { VoteChallengeAttributes } from "@/@types/voteChallengeAttributes";


// Créer un vote pour un challenge
export const voteChallenge = async (req: Request, res: Response) => {
  try {
    const { user_id, challenge_id } = req.body;

    const vote = await VoteChallenge.create({ user_id, challenge_id } as VoteChallengeAttributes);

    res.status(201).json(vote);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Voir tous les votes
export const getAllVotesChallenge = async (_req: Request, res: Response) => {
  try {
    const votes = await VoteChallenge.findAll({
      include: [
        { model: User, as: "voter" },
        { model: Challenge, as: "challengeVote" },
      ],
    });

    res.status(200).json(votes);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
