import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Mock } from 'vitest';
import type { Request, Response } from 'express';
import { commentController } from '../src/controllers/commentController';
import Comment from '../src/models/Comment';
import User from '../src/models/User';

// Mocks les models
vi.mock('../src/models/Comment');
vi.mock('../src/models/User');

// Mocks une fonction pour res.json et res.send
const mockJson = vi.fn();
// Mocks une fonction pour res.status
const mockStatus = vi.fn(() => ({ json: mockJson, send: vi.fn() }));
// Mocks une fonction pour res
const mockRes = { status: mockStatus } as unknown as Response;

// Avant chaque test, on vide les mocks
beforeEach(() => {
  vi.clearAllMocks();
});

describe('commentController', () => {
  describe('createComment', () => {
    it('should return 400 if fields are missing', async () => {
      const req = { body: { content: 'test' } } as Request;
      await commentController.createComment(req, mockRes);
      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ message: 'Champs manquants' });
    });

    it('should create a comment and return 201', async () => {
      const req = {
        body: { challenge_id: 2, content: 'Nice!' },
        userId: 1,
      } as Request;

      // Mock de la fonction create
      const createdComment = { id: 1, content: 'Nice!' };
      (Comment.create as unknown as Mock).mockResolvedValue(createdComment);

      // Test de la fonction createComment
      await commentController.createComment(req, mockRes);

      expect(Comment.create).toHaveBeenCalledWith({
        user_id: 1,
        challenge_id: 2,
        content: 'Nice!',
      });
      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(createdComment);
    });
  });

  describe('getCommentsByChallenge', () => {
    it('should return comments with user info', async () => {
      const req = { params: { challenge_id: '5' } } as unknown as Request;
      const mockComments = [{ id: 1, content: 'Cool', user: {} }];

      // Mock de la fonction findAll
      (Comment.findAll as unknown as Mock).mockResolvedValue(mockComments);

      // Test de la fonction getCommentsByChallenge
      await commentController.getCommentsByChallenge(req, mockRes);

      expect(Comment.findAll).toHaveBeenCalledWith({
        where: { challenge_id: '5' },
        include: [{ model: User, attributes: ['id', 'username', 'avatar'] }],
        order: [['created_at', 'DESC']],
      });

      expect(mockStatus).toHaveBeenCalledWith(200);
      expect(mockJson).toHaveBeenCalledWith(mockComments);
    });
  });

  describe('deleteComment', () => {
    it('should return 404 if comment not found', async () => {
      const req = { params: { id: '999' } } as unknown as Request;
      (Comment.findByPk as unknown as Mock).mockResolvedValue(null);

      // Test de la fonction deleteComment
      await commentController.deleteComment(req, mockRes);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ message: 'Commentaire non trouvé' });
    });

    it('should delete comment and return 204', async () => {
      const destroyMock = vi.fn();
      const req = { params: { id: '1' } } as unknown as Request;
      (Comment.findByPk as unknown as Mock).mockResolvedValue({ destroy: destroyMock });

      // Test de la fonction deleteComment
      await commentController.deleteComment(req, mockRes);

      expect(destroyMock).toHaveBeenCalled();
      expect(mockStatus).toHaveBeenCalledWith(204);
    });
  });

  describe('updateComment', () => {
    it('should return 404 if comment not found', async () => {
      const req = { params: { id: '1' }, body: { content: 'Updated' } } as unknown as Request;
      (Comment.findByPk as unknown as Mock).mockResolvedValue(null);

      // Test de la fonction updateComment
      await commentController.updateComment(req, mockRes);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ message: 'Commentaire non trouvé' });
    });

    it('should update content and return 200', async () => {
      // Mock de la fonction save
      const saveMock = vi.fn();
      // creation d'un commentaire contenant le content et la fonction save
      const comment = { content: '', save: saveMock };
      // creation d'une requete contenant l'id et le nouveau content
      const req = { params: { id: '1' }, body: { content: 'New content' } } as unknown as Request;

      // Mock de la fonction findByPk avec le commentaire créé
      (Comment.findByPk as unknown as Mock).mockResolvedValue(comment);

      // Test de la fonction updateComment
      await commentController.updateComment(req, mockRes);

      expect(comment.content).toBe('New content');
      expect(saveMock).toHaveBeenCalled();
      expect(mockStatus).toHaveBeenCalledWith(200);
      expect(mockJson).toHaveBeenCalledWith(comment);
    });
  });
});
