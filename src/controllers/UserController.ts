// Ce controller va permettre à l'user de gérer son profil
// aux admins d'avoir la liste des users enregistrés

import { Request, Response } from "express";
import User from "../models/User";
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

