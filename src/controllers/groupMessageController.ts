// src/controllers/groupMessage.controller.ts
import { Request, Response } from 'express';
import { GroupMessage } from '../models/GroupMessage';
import { User } from '../models/User';

export const getMessagesForGroup = async (req: Request, res: Response) => {
  const { groupId } = req.params;

  try {
    const messages = await GroupMessage.findAll({
      where: { group_id: groupId },
      include: [
        {
          model: User,
          as: 'sender',
          attributes: ['id', 'username'],
        },
      ],
      order: [['created_at', 'ASC']],
    });

    res.status(200).json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la récupération des messages' });
  }
};
