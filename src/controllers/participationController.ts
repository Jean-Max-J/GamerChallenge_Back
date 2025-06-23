import { Request, Response } from 'express';
import { Participation, User, Challenge, VoteParticipation, Game } from '../models/Associations';
import { ParticipationAttributes } from '../@types/participationAttributes';
import { getFollowersOfUser } from '../services/follow.service';
import { notifyUser } from '../websocket/websocketServer';
import { createNotification } from '../services/notification.service';

// Créer une participation
export const createParticipation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { video_url, challenge_id } = req.body;
    const user_id = req.userId;

    if (!user_id) {
      return;
    }

    // Vérification des champs obligatoires
    if (!video_url || !user_id || !challenge_id) {
      res.status(400).json({
        error: 'Champs manquants : video_url, user_id, challenge_id sont requis.',
      });
      return;
    }

    // Vérification (optionnelle mais recommandée) : l'utilisateur et le challenge existent-ils ?
    const user = await User.findByPk(user_id);
    if (!user) {
      res.status(404).json({ error: 'Utilisateur introuvable.' });
      return;
    }

    const challenge = await Challenge.findByPk(challenge_id);
    if (!challenge) {
      res.status(404).json({ error: 'Challenge introuvable.' });
      return;
    }

    // Création de la participation
    const participation = await Participation.create({
      video_url,
      user_id,
      challenge_id,
    } as ParticipationAttributes);

    // On récupère les followers de l'utilisateur
    const followers = await getFollowersOfUser(user_id);
    // On récupère les id des followers
    const followerIds = followers.map((follower) => follower.follower_id);
    // On envoie un message a chaque follower
    followerIds.forEach((followerId) => {
      notifyUser(followerId, `${user.username} participe au challenge ${challenge.title} !`);
      createNotification(
        followerId,
        user_id,
        `${user.username} participe au challenge ${challenge.title} !`,
      );
    });

    res.status(201).json(participation);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Mettre à jour une participation
export const updateParticipation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { video_url, challenge_id, participation_id } = req.body;
    const user_id = req.userId;

    if (!user_id) {
      return;
    }

    // Vérification des champs obligatoires
    if (!video_url || !user_id || !challenge_id) {
      res.status(400).json({
        error: 'Champs manquants : video_url, user_id, challenge_id sont requis.',
      });
      return;
    }

    // Vérification (optionnelle mais recommandée) : l'utilisateur et le challenge existent-ils ?
    const user = await User.findByPk(user_id);
    if (!user) {
      res.status(404).json({ error: 'Utilisateur introuvable.' });
      return;
    }

    const challenge = await Challenge.findByPk(challenge_id);
    if (!challenge) {
      res.status(404).json({ error: 'Challenge introuvable.' });
      return;
    }

    // Mise à jour de la participation
    const participation = await Participation.findByPk(participation_id);
    if (!participation) {
      res.status(404).json({ error: 'Participation introuvable.' });
      return;
    }
    const isUpdated = await participation.update({
      video_url,
      user_id,
      challenge_id,
    });
    if (!isUpdated) {
      res.status(400).json({ error: 'Participation non mise à jour.' });
      return;
    }

    res.status(200).json(participation);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Liste des participations
export const getAllParticipations = async (req: Request, res: Response) => {
  const { limit = 10 } = req.query;
  const { offset = 0 } = req.query;
  const { sortField = 'id' } = req.query as { sortField: string };
  const { sortOrder = 'DESC' } = req.query;
  try {
    const participations = await Participation.findAll({
      limit: Number(limit),
      offset: Number(offset),
      order: [[sortField, sortOrder as 'ASC' | 'DESC']],
      include: [
        { model: User },
        { model: Challenge, include: [{ model: Game }] },
        { model: VoteParticipation },
      ],
    });

    res.status(200).json(participations);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getParticipationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const participation = await Participation.findByPk(id, {
      include: { model: Challenge, include: [{ model: Game }] },
    });
    if (!participation) {
      res.status(404).json({ error: 'Participation not found' });
      return;
    }
    res.status(200).json(participation);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Supprimer une participation
export const deleteParticipation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const participation = await Participation.findByPk(id);
    if (!participation) {
      res.status(404).json({ error: 'Participation not found' });
      return;
    }
    await participation.destroy();
    res.status(200).json({ message: 'Participation deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
