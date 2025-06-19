import { Request, Response } from 'express';
import Game from '../models/Game';
import { GameAttributes } from '../@types/gameAttributes';
import Genre from '../models/Genre';
import Platform from '../models/Platform';
import Challenge from '../models/Challenge';
import { Participation, User, VoteChallenge } from '../models/Associations';

 const GameController = {
   async createGame(req: Request, res: Response):Promise<void> {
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
        game_cover: ''
      });

       res.status(201).json({ message: 'Jeu créé', game });
       return
    } catch (err: any) {
      console.error(err);
       res.status(400).json({ message: "Problème lors de la création du jeu" });
       return
    }
  },

  async getAllGames(_req: Request, res: Response): Promise<void> {
    try {
      const games = await Game.findAll({
        include:[
          {model:Genre, through:{attributes:[]}},
          {model:Platform, through:{attributes:[]}},
          {model:Challenge, 
            include: [
              {model: User},
            ]
          }
        ]
      });
       res.status(200).json(games);
       return
    } catch (err: any) {
      console.error(err);
       res.status(500).json({ message: "Erreur lors de la récupération des jeux" });
       return
    }
  },

  async getGameBySlug(req: Request, res: Response):Promise<void> {
    try {
      const gameSlug = req.params.slug;
      const game = await Game.findOne({ 
        where: { slug: gameSlug },
        include: [
          { model: Genre, through: { attributes: [] } },
          { model: Platform, through: { attributes: [] } },
          { model: Challenge,  include: [{ model: User }, { model: Participation }, {model: VoteChallenge }] }]
    });

      if (!game) {
         res.status(404).json({ message: "Jeu non trouvé" });
         return
      }

       res.status(200).json(game);
       return
    } catch (err: any) {
      console.error(err);
       res.status(500).json({ message: "Erreur lors de la récupération du jeu" });
       return
    }
  },

  async updateGame(req: Request, res: Response):Promise<void> {
    try {
      const gameId = parseInt(req.params.id ?? '');
      const { name, synopsis, release_date, editor, developper } = req.body as GameAttributes;

      const game = await Game.findByPk(gameId);

      if (!game) {
         res.status(404).json({ message: "Jeu non trouvé" });
         return
      }

      await Game.update({name, synopsis, release_date, editor, developper}, {where: { id : gameId}})
      
      game.name = name;
      game.synopsis = synopsis;
      game.release_date = release_date;
      game.editor = editor;
      game.developper = developper;

      await game.save();

       res.status(200).json({ message: 'Jeu mis à jour', game });
       return
    } catch (err: any) {
      console.error(err);
       res.status(400).json({ message: "Problème lors de la mise à jour du jeu" });
       return
    }
  },

  async deleteGame(req: Request, res: Response):Promise<void> {
    try {
      const gameId = parseInt(req.params.id ?? '');
      const game = await Game.findByPk(gameId);

      if (!game) {
        res.status(404).json({ message: "Jeu non trouvé" });
        return 
      
      }

      await game.destroy();

       res.status(200).json({ message: 'Jeu supprimé' });
       return
    } catch (err: any) {
      console.error(err);
       res.status(500).json({ message: "Erreur lors de la suppression du jeu" });
       return
    }
  }
};

export {GameController};


