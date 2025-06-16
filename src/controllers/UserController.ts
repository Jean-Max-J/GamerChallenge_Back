// Ce controller va permettre à l'user de gérer son profil
// aux admins d'avoir la liste des users enregistrés

import { Request, Response } from "express";
import User from "../models/User";
import { UserAttributes } from "src/@types/userAttributes";
// import { logger } from "../lib/logger";


//* ===================== Se déconnecter ==========================

export async function logout(_: Request, res: Response): Promise<void> {
    //Au logout je supprime les cookies.
    res.clearCookie('accessToken');
    res.clearCookie('csrfToken');
    res.clearCookie('refreshToken')
    res.status(204).json({ status: 204, message: "Vous avez été déconnecté" });
}

//* ===================== User profile ==========================

export async function getCurrentUser(req: Request, res: Response): Promise<void> {
  try {
      // On recupère l'user par l'id dans le token qui sera ajouter dans req. grace 
      //au MW d'authenthification
    const userId = req.userId;

    if (!userId) {
     res.status(404).json({
        error: "Id introuvable"})
        return;
    }

    const user = await User.findByPk(userId, {
      attributes: { exclude: ["password"] }
    });


    if (!user) {
    res.status(404).json({
        error: "Utilisateur introuvable"})
        return;
    }
    // auth ok
    res.json({ isAuthenticated: true, user });
  } catch (error) {
    //logger.debug(error);
    res.json({ isAuthenticated: false, user: null });
  }
}
// ===================== Delete user ==========================

export async function deleteUserById(req: Request, res: Response): Promise<void> {
  const userId = req.params.id;

  try {
    const user = await User.findByPk(userId);
    if (!user) {
      res.status(404).json ({
        error: "Utilisateur introuvable"
      }) 
      return; 
    }
    await user.destroy();

    res.status(200).json({
      status: 200,
      message: `L'utilisateur ${userId} est bien supprimé !`
    });

  } catch (error: any) {
    res.status(error.status || 500).json({
      status: error.status || 500,
      message: error.message || "Une erreur s'est produite lors de la suppression de l'utilisateur"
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
        error: "Id introuvable"})
        return;
    }
    
    // On liste les champs que l'user peut modifier
    // On précise que ces données sont stockés dans le typage UserAttributes
    const {username, firstname, lastname, avatar, email, is_verified, password} = req.body as UserAttributes;

    //const profil = await User.findByPk(userId);
    const profilUser = await User.update( // On appelle la bdd via la méthode update de Sequelize
      {username, 
      firstname,
      lastname,
      avatar,
      email,
      is_verified,
      password}, 
      {where: {id: userId}}); // On précise que l'id se trouve dans userId dans la bdd

      res.status(200).json(profilUser); // On appelle la const
      } catch (error) {
        res.status(500).json({error :(error as Error).message});
      };
    
    }


