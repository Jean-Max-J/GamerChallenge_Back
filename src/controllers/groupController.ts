import { Request, Response } from 'express';
import { Group, GroupMember, User } from '../models/Associations';

export const getAllGroups = async (req: Request, res: Response) => {
  try {
    const { limit = '18', offset = '0' } = req.query;

    const parsedLimit = parseInt(limit as string);
    const parsedOffset = parseInt(offset as string);

    const { count, rows: groups } = await Group.findAndCountAll({
      attributes: ['id', 'name', 'description', 'created_at', 'updated_at'],

      limit: parsedLimit,
      offset: parsedOffset,
      distinct: true,
    });

    res.status(200).json({ count, groups });
  } catch (err) {
    console.error('Erreur récupération groupes :', err);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération des groupes' });
  }
};

export const createGroup = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;
    const userId = req.userId;

    const group = await Group.create({ name, description });
    await GroupMember.create({ user_id: userId, group_id: group.id, role: 'admin' });

    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la création du groupe' });
  }
};

export const joinGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { groupId } = req.params;

    const [membership, created] = await GroupMember.findOrCreate({
      where: { user_id: userId, group_id: groupId },
    });

    if (!created) {
      res.status(400).json({ message: 'Déjà membre de ce groupe' });
      return;
    }

    res.status(200).json({ message: 'Groupe rejoint avec succès' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur pour rejoindre le groupe' });
  }
};

export const getUserGroups = async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.userId, {
      include: {
        model: Group,
        as: 'groups',
        through: { attributes: ['role'] },
      },
    });

    res.status(200).json(user?.groups || []);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération des groupes' });
  }
};

export const getGroupMembers = async (req: Request, res: Response): Promise<void> => {
  try {
    const { groupId } = req.params;

    const isMember = await GroupMember.findOne({
      where: { user_id: req.userId, group_id: groupId },
    });

    if (!isMember) {
      res.status(403).json({ message: 'Accès interdit à ce groupe' });
      return;
    }

    const group = await Group.findByPk(groupId, {
      include: [
        {
          model: User,
          as: 'members',
          attributes: ['id', 'username', 'firstname', 'lastname', 'avatar'],
          through: {
            attributes: ['role'],
          },
        },
      ],
    });

    if (!group) {
      res.status(404).json({ message: 'Groupe introuvable' });
      return;
    }

    res.status(200).json({ members: group.members });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de la récupération des membres du groupe' });
  }
};

export const getGroupById = async (req: Request, res: Response) => {
  try {
    const { groupId } = req.params;

    // Check if the user is a member of the group
    const isMember = await GroupMember.findOne({
      where: { user_id: req.userId, group_id: groupId },
    });

    if (!isMember) {
      res.status(403).json({ message: 'Accès interdit à ce groupe' });
      return;
    }

    const group = await Group.findByPk(groupId, {
      include: [
        {
          model: User,
          through: { attributes: ['role'] },
        },
      ],
    });

    if (!group) {
      res.status(404).json({ message: 'Groupe introuvable' });
      return;
    }

    res.status(200).json(group);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la récupération du groupe' });
  }
};
export const leaveGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.userId;
    const { groupId } = req.params;

    const membership = await GroupMember.findOne({
      where: { user_id: userId, group_id: groupId },
    });

    if (!membership) {
      res.status(404).json({ message: "Vous n'êtes pas membre de ce groupe" });
      return;
    }

    await membership.destroy();

    res.status(200).json({ message: 'Vous avez quitté le groupe avec succès' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la sortie du groupe' });
  }
};
