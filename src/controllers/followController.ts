import { Request, Response } from 'express';
import Follow from '../models/Follow';

export const addFollow = async (req: Request, res: Response) => {
  try {
    const follower_id = req.userId;
    const { following_id } = req.body;

    if (follower_id === following_id) throw new Error('Impossible de se follow soi même');

    // Ici on recherche si le follow existe déjà , sinon on le crée [created] est
    // un boolean envoyé par sequelize par la méthode findOrCreate pour savoir si ça a déjà étais crée ou non
    // ça nous permettra de geré un message si c'est déjà le cas
    const [follow, created] = await Follow.findOrCreate({ where: { follower_id, following_id } });

    if (!created) {
      // 304 - not modified ,  me parait justifié a voir...
      res.status(304).json('Déjà follow');
      return;
    }

    res.status(201).json(follow);
    return;
  } catch (err) {
    res.status(500).json({ err: (err as Error).message });
    return;
  }
};

export const removeFollow = async (req: Request, res: Response) => {
  try {
    const follower_id = req.userId;
    const { following_id } = req.params;

    const deleted = await Follow.destroy({ where: { follower_id, following_id } });

    if (!deleted) {
      res.status(404).json('Tu ne le follow pas.');
      return;
    }

    res.status(200).json('Tu as bien arreter del e follow !');
    return;
  } catch (err) {
    res.status(500).json({ err: (err as Error).message });
    return;
  }
};

export async function checkFollow(req: Request, res: Response) {
  try {
    const follower_id = req.userId;
    const { following_id } = req.params;

    const follow = await Follow.findOne({ where: { follower_id, following_id } });
    res.json({ isFollowing: !!follow });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
}
