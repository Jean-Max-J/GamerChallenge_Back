// Ce controller va permettre à l'user de gérer son profil
// aux admins d'avoir la liste des users enregistrés

import { Request, Response } from 'express';
import { UserAttributes } from '../@types/userAttributes';
import { Op } from 'sequelize';
import {
  Challenge,
  Game,
  VoteParticipation,
  Participation,
  User,
  Group,
} from '../models/Associations';
import { avatarList } from '../lib/avatar';
// import { logger } from "../lib/logger";

//* ===================== User profile ==========================

export async function getCurrentUser(req: Request, res: Response): Promise<void> {
  try {
    // On recupère l'user par l'id dans le token qui sera ajouter dans req. grace
    //au MW d'authenthification
    const userId = req.userId;

    if (!userId) {
      res.status(404).json({
        error: 'Id introuvable',
      });
      return;
    }

    const user = await User.findByPk(userId, {
      attributes: {
        exclude: ['password'],
      },
      include: [
        {
          association: 'followings',
          attributes: ['id', 'username'],
          through: { attributes: [] },
        },
        {
          association: 'groups',
          through: { attributes: [] },
        },
        { model: Challenge },
        {
          model: Participation,
          include: [
            { model: User },
            { model: Challenge, include: [{ model: Game }] },
            { model: VoteParticipation },
          ],
        },
      ],
    });

    if (!user) {
      res.status(404).json({
        error: 'Utilisateur introuvable',
      });
      return;
    }
    // auth ok
    res.json({ isAuthenticated: true, user });
  } catch (error) {
    //logger.debug(error);
    res.json({ isAuthenticated: false, user: null });
  }
}
//* ===================== Delete user ==========================

export async function deleteUserById(req: Request, res: Response): Promise<void> {
  const userId = req.params.id;

  try {
    const user = await User.findByPk(userId);
    if (!user) {
      res.status(404).json({
        error: 'Utilisateur introuvable',
      });
      return;
    }
    await user.destroy();

    res.status(200).json({
      status: 200,
      message: `L'utilisateur ${userId} est bien supprimé !`,
    });
  } catch (error: any) {
    res.status(error.status || 500).json({
      status: error.status || 500,
      message: error.message || "Une erreur s'est produite lors de la suppression de l'utilisateur",
    });
  }
}

// *===================== Update Profil ==========================
export async function UpdateProfil(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.userId;

    // On vérifie que l'user existe bien
    if (!userId) {
      res.status(404).json({
        error: 'Id introuvable',
      });
      return;
    }

    // On liste les champs que l'user peut modifier
    // On précise que ces données sont stockés dans le typage UserAttributes
    const { username, firstname, lastname, avatar, email, is_verified, password ,stream} =
      req.body as UserAttributes;

    //On verifie au cas ou mais normalement
    //l'user n'as pas d'autre choix que ceux qu'on lui laisse a disposition
    if (!avatarList.includes(avatar)) {
      res.status(400).json({ message: 'Avatar non autorisé' });
      return;
    }
    //const profil = await User.findByPk(userId);
    const profilUser = await User.update(
      // On appelle la bdd via la méthode update de Sequelize
      { username, firstname, lastname, avatar, email, is_verified, password,stream },
      { where: { id: userId } },
    ); // On précise que l'id se trouve dans userId dans la bdd

    res.status(200).json(profilUser); // On appelle la const
    return;
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
    return;
  }
}

// *===================== All users ==========================

export async function getAllUsers(_req: Request, res: Response): Promise<void> {
  try {
    const allUsers = await User.findAll({
      attributes: { exclude: ['password'] },
      include: [
        {
          association: 'groups',
          through: { attributes: [] },
        },
        { model: Participation, include: [{ model: VoteParticipation }] },
      ],
    });
    res.status(200).json(allUsers);
    return;
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
    return;
  }
}

// *===================== By Username ==========================
export async function getUserByUsername(req: Request, res: Response): Promise<void> {
  try {
    let { username } = req.query;

    if (!username) {
      res.status(400).json({ error: "Le nom d'utilisateur est requis" });
      return;
    }

    // Verifié que l'username est bien une string sinon on le convertie
    if (Array.isArray(username)) {
      username = username[0];
    } else if (typeof username !== 'string') {
      username = String(username);
    }

    //On formate le username pour le LIKE de postgreSQL
    const usernameLike = `%${username}%`;

    const user = await User.findAll({
      where: { username: { [Op.like]: usernameLike } },
      attributes: { exclude: ['password'] },
      include: [
        {
          association: 'groups',
          through: { attributes: [] },
        },
        {
          model: Participation,
          include: [{ model: VoteParticipation }, { model: Challenge, include: [{ model: Game }] }],
        },
        { association: 'followings', attributes: ['id', 'username'], through: { attributes: [] } },
      ],
    });

    if (!user) {
      res.status(404).json({ error: 'Utilisateur introuvable' });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
}
