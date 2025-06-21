import { Request, Response } from 'express';
import Game from '../models/Game';
import { GameAttributes } from '../@types/gameAttributes';
import Genre from '../models/Genre';
import Platform from '../models/Platform';
import Challenge from '../models/Challenge';
import { Participation, User, VoteChallenge } from '../models/Associations';
import { Op, Sequelize } from 'sequelize';

const GameController = {
  async createGame(req: Request, res: Response): Promise<void> {
    try {
      const { name, synopsis, release_date, editor } = req.body as GameAttributes;

      const game = await Game.create({
        name,
        synopsis,
        release_date,
        editor,
        id: 0,
        slug: '',
        developper: '',
        game_cover: '',
      });

      res.status(201).json({ message: 'Jeu créé', game });
      return;
    } catch (err: any) {
      console.error(err);
      res.status(400).json({ message: 'Problème lors de la création du jeu' });
      return;
    }
  },

  async getAllGames(req: Request, res: Response): Promise<void> {
    try {
      const {
        genre,
        platform,
        sort = 'name',
        order = 'ASC',
        limit = '9',
        offset = '0',
        random,
      } = req.query;

      // On transform en string pour que sequelize accepte
      const parsedLimit = parseInt(limit as string);
      const parsedOffset = parseInt(offset as string);

      // On verifie si il y'a des genre et des platform et les split en tableau
      const genreFilter = genre ? (genre as string).split(',').map((g) => g.trim()) : null;
      const platformFilter = platform ? (platform as string).split(',').map((p) => p.trim()) : null;

      // findAndCountAll Indispensable pour la pagination
      // & on destructure pour recuperer le nombre de ligne et leurs contenu pour ensuite gerer la pagination dans le front
      const { count, rows: games } = await Game.findAndCountAll({
        include: [
          {
            model: Genre,
            through: { attributes: [] },

            ...(genreFilter
              ? {
                  where: {
                    name: {
                      [Op.in]: genreFilter,
                    },
                  },
                  required: true,
                }
              : {}),
          },

          {
            model: Platform,
            through: { attributes: [] },
            ...(platformFilter
              ? {
                  where: {
                    name: {
                      [Op.in]: platformFilter,
                    },
                  },
                  required: true,
                }
              : {}),
          },
          { model: Challenge, include: [{ model: User }] },
        ],
        order:
          //Si on demande un random dans ce cas on randomize l'ordre
          random === 'true'
            ? Sequelize.literal('RANDOM()')
            : [[sort as string, (order as string).toUpperCase()]],
        limit: parsedLimit,
        offset: parsedOffset,
        distinct: true,
      });

      res.status(200).json({
        count,
        games,
        // Pour connaitre la page actuelle
        page: Math.floor(parsedOffset / parsedLimit) + 1,
        // Puis pour calculer le nombre total de page en frontend
        pageSize: parsedLimit,
      });
      return;
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ message: 'Erreur lors de la récupération des jeux' });
      return;
    }
  },

  async getGameBySlug(req: Request, res: Response): Promise<void> {
    try {
      const gameSlug = req.params.slug;
      const game = await Game.findOne({
        where: { slug: gameSlug },
        include: [
          { model: Genre, through: { attributes: [] } },
          { model: Platform, through: { attributes: [] } },
          {
            model: Challenge,
            include: [
              { model: User },
              { model: Participation, include: [{ model: User }] },
              { model: VoteChallenge },
            ],
          },
        ],
      });

      if (!game) {
        res.status(404).json({ message: 'Jeu non trouvé' });
        return;
      }

      res.status(200).json(game);
      return;
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ message: 'Erreur lors de la récupération du jeu' });
      return;
    }
  },

  async updateGame(req: Request, res: Response): Promise<void> {
    try {
      const gameId = parseInt(req.params.id ?? '');
      const { name, synopsis, release_date, editor, developper } = req.body as GameAttributes;

      const game = await Game.findByPk(gameId);

      if (!game) {
        res.status(404).json({ message: 'Jeu non trouvé' });
        return;
      }

      await Game.update(
        { name, synopsis, release_date, editor, developper },
        { where: { id: gameId } },
      );

      game.name = name;
      game.synopsis = synopsis;
      game.release_date = release_date;
      game.editor = editor;
      game.developper = developper;

      await game.save();

      res.status(200).json({ message: 'Jeu mis à jour', game });
      return;
    } catch (err: any) {
      console.error(err);
      res.status(400).json({ message: 'Problème lors de la mise à jour du jeu' });
      return;
    }
  },

  async deleteGame(req: Request, res: Response): Promise<void> {
    try {
      const gameId = parseInt(req.params.id ?? '');
      const game = await Game.findByPk(gameId);

      if (!game) {
        res.status(404).json({ message: 'Jeu non trouvé' });
        return;
      }

      await game.destroy();

      res.status(200).json({ message: 'Jeu supprimé' });
      return;
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ message: 'Erreur lors de la suppression du jeu' });
      return;
    }
  },
};

export { GameController };
