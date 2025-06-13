import { Request, Response } from "express";
import { Challenge, User, Game, Participation, VoteChallenge } from "../models/Associations";



export const createChallenge = async (req: Request, res: Response) => {
  try {
    const {title, description, userId, gameId, rules} = req.body;

    const newChallenge = await Challenge.create({
      title,
      description,
      rules,
      slug: title.toLowerCase().replace(/\s+/g, "-"),
      creationDate: new Date(),
      userId,
      gameId,
      id: 0
    });

    res.status(201).json(newChallenge);
  } catch (error) {
    res.status(500).json({error: (error as Error).message});
    
  }
};

export const getAllChallenges = async (_req: Request, res: Response) => {
  try {
    const challenges = await Challenge.findAll({
      include : [
        {model: User, as: "creator", attributes:["id","username"]},
        {model: Game, as: "game"},
        {model: Participation, as : "participations"},
        {model: VoteChallenge, as: "Votes"},
      ]
    });
    res.status(200).json(challenges);

  } catch (error) {
    res.status(500).json({error: (error as Error).message});
  }
}

export const getChallengeById = async (req: Request, res: Response) : Promise<void> => {
try {
  const { id } = req.params;
  const challenge = await Challenge.findByPk(Number(id), {
    include : [
      { model: User, as: "creator" },
      { model: Game, as: "game" },
      { model: Participation, as: "participations" },
      { model: VoteChallenge, as: "votes" },
    ]
  });
  if(!challenge) {
    res.status(404).json({ message: "Challenge not found"});
    return;
  }

  res.status(200).json(challenge);
} catch (error) {
  res.status(500).json({error: (error as Error).message});

}
};

export const updateChallenge = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, rules, gameId} = req.body;

    const challenge = await Challenge.findByPk(Number(id));
    if (!challenge) {
      res.status(404).json({ message: "Challenge not found" });
      return
    }
    
    await challenge.update ({
      title,
      description,
      rules,
      slug: title.toLowerCase().replace(/\s+/g, "-"),
      gameId,
    });

    res.status(200).json(challenge);
  }catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteChallenge = async (req: Request, res: Response): Promise<void> => {
  try {
    const {id} = req.params;
    const challenge = await Challenge.findByPk(Number(id));

    if (!challenge) {
     res.status(404).json({ message: "Challenge not found"});
     return
    }
    await challenge.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: (error as Error).message});
  }
};

