import { Request, Response } from 'express';
import Comment from '../models/Comment';
import User from '../models/User';

const commentController = {
  async createComment(req: Request, res: Response) {
    try {
      const user_id = req.userId;
      const { challenge_id, content } = req.body;
      if (!user_id || !challenge_id || !content) {
        return res.status(400).json({ message: 'Champs manquants' });
      }
      const comment = await Comment.create({ user_id, challenge_id, content });
      res.status(201).json(comment);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },

  async getCommentsByChallenge(req: Request, res: Response) {
    try {
      const { challenge_id } = req.params;
      const comments = await Comment.findAll({
        where: { challenge_id },
        include: [{ model: User, attributes: ['id', 'username', 'avatar'] }],
        order: [['created_at', 'DESC']],
      });
      res.status(200).json(comments);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },

  async deleteComment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const comment = await Comment.findByPk(id);
      if (!comment) {
        return res.status(404).json({ message: 'Commentaire non trouvé' });
      }
      await comment.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },

  async updateComment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { content } = req.body;
      const comment = await Comment.findByPk(id);
      if (!comment) {
        return res.status(404).json({ message: 'Commentaire non trouvé' });
      }
      comment.content = content;
      await comment.save();
      res.status(200).json(comment);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },
};

export { commentController };
