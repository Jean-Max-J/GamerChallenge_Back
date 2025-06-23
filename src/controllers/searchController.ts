import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Challenge, Game, User, Group } from '../models/Associations';

export const searchByQuery = async (req: Request, res: Response) => {
  try {
    let { query } = req.query;

    if (!query) {
      res.status(400).json({ error: 'Une valeur est nécessaire pour rechercher' });
      return;
    }

    // Verifié que la query est bien une string sinon on le convertie
    if (Array.isArray(query)) {
      query = query[0];
    } else if (typeof query !== 'string') {
      query = String(query);
    }

    //On formate la query pour le LIKE de postgreSQL
    const queryLike = `%${query}%`;

    const [users, challenges, games, groups] = await Promise.all([
      User.findAll({
        where: { username: { [Op.iLike]: queryLike } },
        attributes: { exclude: ['password'] },
      }),
      Challenge.findAll({ where: { title: { [Op.iLike]: queryLike } } }),
      Game.findAll({ where: { name: { [Op.iLike]: queryLike } } }),
      Group.findAll({ where: { name: { [Op.iLike]: queryLike } } }),
    ]);

    res.status(200).json({ users, challenges, games, groups });
    return;
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
    return;
  }
};
