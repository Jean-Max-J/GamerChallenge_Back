import { Request, Response } from 'express';
import Game from '../models/Game';
import { GameAttributes } from '@/@types/gameAttributes';

 const GameController = {
   async createGame(req: Request, res: Response) {
    try {
      const { name, synopsis, releaseDate, editor } = req.body as GameAttributes;

      const game = await Game.create({
        name,
        synopsis,
        releaseDate,
        editor,
        id: 0,
        slug: '',
        developper: ''
      });

       res.status(201).json({ message: 'Jeu créé', game });
       
    } catch (err: any) {
      console.error(err);
       res.status(400).json({ message: "Problème lors de la création du jeu" });
       
    }
  },

  async getAllGames(_req: Request, res: Response){
    try {
      const games = await Game.findAll();
       res.status(200).json(games);
      
    } catch (err: any) {
      console.error(err);
       res.status(500).json({ message: "Erreur lors de la récupération des jeux" });
       
    }
  },

  async getGameBySlug(req: Request, res: Response) {
    try {
      const gameSlug = req.params.slug;
      const game = await Game.findOne({ where: { slug: gameSlug } });

      if (!game) {
         res.status(404).json({ message: "Jeu non trouvé" });
         
      }

       res.status(200).json(game);
       
    } catch (err: any) {
      console.error(err);
       res.status(500).json({ message: "Erreur lors de la récupération du jeu" });
       return
    }
  },

  async updateGame(req: Request, res: Response) {
    try {
      const gameId = parseInt(req.params.id ?? '');
      const { name, synopsis, releaseDate, editor, developper } = req.body as GameAttributes;

      const game = await Game.findByPk(gameId);

      if (!game) {
         res.status(404).json({ message: "Jeu non trouvé" });
         return
      }

      game.name = name;
      game.synopsis = synopsis;
      game.releaseDate = releaseDate;
      game.editor = editor;
      game.developper = developper;

      await game.save();

       res.status(200).json({ message: 'Jeu mis à jour', game });
      
    } catch (err: any) {
      console.error(err);
       res.status(400).json({ message: "Problème lors de la mise à jour du jeu" });
      
    }
  },

  async deleteGame(req: Request, res: Response) {
    try {
      const gameId = parseInt(req.params.id ?? '');
      const game = await Game.findByPk(gameId);

      if (!game) {
        res.status(404).json({ message: "Jeu non trouvé" });
        return 
      
      }

      await game.destroy();

       res.status(200).json({ message: 'Jeu supprimé' });
       
    } catch (err: any) {
      console.error(err);
       res.status(500).json({ message: "Erreur lors de la suppression du jeu" });
       
    }
  }
};

export {GameController};
// export function getAllGames(arg0: string, getAllGames: any) {
//     throw new Error('Function not implemented.');
// }

// export function getGameBySlug(arg0: string, getGameBySlug: any) {
//     throw new Error('Function not implemented.');
// }

// export function createGame(arg0: string, createGame: any) {
//     throw new Error('Function not implemented.');
// }

// export function updateGame(arg0: string, updateGame: any) {
//     throw new Error('Function not implemented.');
// }

// export function deleteGame(arg0: string, deleteGame: any) {
//     throw new Error('Function not implemented.');
// }

