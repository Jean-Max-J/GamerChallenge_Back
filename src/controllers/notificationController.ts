import { Request, Response } from 'express';
import { User, Notification } from '../models/Associations';

export const getAllNotifications = async (req: Request, res: Response) => {
  try {
    const user_id = req.userId;

    if (!user_id) {
      res.status(404).json({ message: 'Utilisateur non trouvé' });
      return;
    }
    const notifications = await Notification.findAll({
      where: { follower_id: user_id },
      include: [
        {
          model: User,
          as: 'followed',
          attributes: ['id', 'username'],
        },
      ],
      order: [['created_at', 'DESC']],
    });
    res.status(200).json(notifications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByPk(Number(id));

    if (!notification) {
      res.status(404).json({ message: 'Notification non trouvée' });
      return;
    }
    await notification.destroy();
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
