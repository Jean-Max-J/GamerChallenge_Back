import { Request, Response } from "express";
import { Participation, User, Challenge, VoteParticipation } from "../models/Associations";
import { ParticipationAttributes } from "@/@types/participationAttributes";

// Créer une participation
export const createParticipation = async (req: Request, res: Response) => {
  try {
    const { video_url, user_id, challenge_id } = req.body;

    const participation = await Participation.create({
      video_url,
      user_id,
      challenge_id,
    }as ParticipationAttributes);

    res.status(201).json(participation);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Liste des participations
export const getAllParticipations = async (_req: Request, res: Response) => {
  try {
    const participations = await Participation.findAll({
      include: [
        { model: User, as: "submitter" },
        { model: Challenge, as: "challenge" },
        { model: VoteParticipation, as: "votes" },
      ],
    });

    res.status(200).json(participations);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
