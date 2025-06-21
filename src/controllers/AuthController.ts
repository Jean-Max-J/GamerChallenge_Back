// avoir l'auto completion ts
import { Request, Response } from 'express';
// Pour hasher et sécuriser le mdp
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import User from '../models/User';
// Je recup la clé secrete et la string dit à ts que c'est pas undefined
import crypto from 'crypto';
import passwordSchema from '../schemas/password.schema';
import emailSchema from '../schemas/email.schema';
import { sendVerificationEmail, sendPasswordResetEmail } from '../services/nodemailer';

//* ===================== Créer un compte ==========================
export async function signUp(req: Request, res: Response): Promise<void> {
  try {
    // Forcer ts à considèrer req.body comme un objet contenant ces champs
    const { username, firstname, lastname, email, password, passwordConfirm } = req.body as {
      username: string;
      firstname: string;
      lastname: string;
      email: string;
      password: string;
      passwordConfirm: string;
    };

    if (password !== passwordConfirm) {
      res.status(400).json({ message: 'Les mots de passe ne correspondent pas' });
      return;
    }

    // On vérifie que le mdp et l'email correspondent au schema
    const passwordValidation = passwordSchema.safeParse(password);
    const emailValidation = emailSchema.safeParse(email);

    if (!passwordValidation.success) {
      const messages = passwordValidation.error.errors.map((error) => error.message);
      res.status(400).json({ messages });
      return;
    }

    if (!emailValidation.success) {
      const messages = emailValidation.error.errors.map((error) => error.message);
      res.status(400).json({ messages });
      return;
    }

    // Hashage du mot de passe
    const hashed = await argon2.hash(password);

    // On genere un token de verification
    const verificationToken = crypto.randomBytes(32).toString('hex');

    //le new user est stocké dans la bdd via Sequelzie
    const user = await User.create({
      username,
      firstname,
      lastname,
      email,
      verificationToken,
      password: hashed, // le mdp sera remplacé par le hash généré par argon2
      is_verified: false, // Je laisse sur false ? le compte ne sera pas vérifié par défaut
      created_at: new Date(),
      avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
    });

    // On ne renvoit pas le mdp pour ne pas le renvoyer au client
    const UserData = user.toJSON();
    delete (UserData as any).password;

    // On envoie le token de verification
    await sendVerificationEmail(user, verificationToken);

    res.status(201).json({ user: UserData });
    return;
  } catch (err: any) {
    console.error(err);
    // Erreur si la création ne se fait pas
    res.status(400).json({ message: 'Un problème est survenu' });
    return;
  }
}

//* ===================== Se connecter ==========================
export async function login(req: Request, res: Response): Promise<void> {
  try {
    // la requete contiendra ces champs
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    // On va chrcher l'user dans la bdd via l'email car unique
    const user = await User.findOne({ where: { email } });
    if (!user) {
      // On reste vague dans le message pour éviter des tentatives frauduleuses
      res.status(401).json({ message: '🫢 Attention, tes identifiants sont incorrects' });
      return;
    }

    // On vérifie que le compte est vérifié
    if (!user.is_verified) {
      res.status(401).json({ message: "🫢 Votre compte n'est pas activé, vérifiez votre email" });
      return;
    }

    // On vérifie que le mdp correspond bien au hash sinon message erreur
    const valid = await argon2.verify(user.password, password);
    if (!valid) {
      res.status(401).json({ message: '🫢 Attention, tes identifiants sont incorrects' });
      return;
    }

    // Le token d'accés a durée limité normalement (15 à 30 min max) pour s'authenthifier
    //Il renvoi l'id USER , et la SECRET KEY
    const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET_KEY as string, {
      expiresIn: '1h',
    });

    // On génére un token CSRF (y'a des modules plus pointue pour ça normalement)
    // On lui randomize les numéros et les mets en string d'hexadecimal
    const csrfToken = crypto.randomBytes(32).toString('hex');

    //On crée le token de refresh qui est un token plus long
    //Pour rester authenthifié
    const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET_KEY as string, {
      expiresIn: '7d',
    });

    //On envoie l'accessToken dans un cookie qui ressemblera à :
    // accessToken: <TOKEN>
    res.cookie('accessToken', accessToken, {
      //On lui dis que JS n'y aura pas accès
      httpOnly: true,
      //On lui dis qu'il ne sera pas utilisé qu'avec du HTTPS
      secure: false,
      //Ici on lui indique si il est sur le même domaine ou non (dans notre cas non)
      sameSite: 'lax',
      //Sa durée de vie:
      maxAge: 60 * 60 * 1000,
    });

    //On envoie le refreshToken dans un cookie qui ressemblera à :
    // refreshToken: <TOKEN>
    res.cookie('refreshToken', refreshToken, {
      //On lui dis que JS n'y aura pas accès
      httpOnly: true,
      //On lui dis qu'il ne sera pas utilisé qu'avec du HTTPS
      secure: false,
      //Ici on lui indique si il est sur le même domaine ou non (dans notre cas non)
      sameSite: 'lax',
      //Sa durée de vie: 7 jours en millisecondes
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
    });

    //On envoie le CSRF Token dans un cookie qui ressemblera à :
    // csrfToken: <TOKEN>
    res.cookie('csrfToken', csrfToken, {
      //On lui dis que JS y aura accès
      httpOnly: false,
      //On lui dis qu'il ne sera pas utilisé qu'avec du HTTPS
      secure: false,
      //Ici on lui indique si il est sur le même domaine ou non (dans notre cas non)
      sameSite: 'lax',
      //Sa durée de vie: 7 jours en millisecondes
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
    });

    const UserData = user.toJSON();
    delete (UserData as any).password; // ne pas renvoyer le mdp au client

    res.json({ csrfToken, userId: UserData.id });
    return;
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
    return;
  }
}

//* ===================== Une fonction de refreshToken pour rafraichir le token d'acces ==========================
export async function refreshAccessToken(req: Request, res: Response) {
  try {
    // Ici on met le  refreshToken que l'on récupère dans la request
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      res.status(401).json({ message: 'Refresh token manquant' });
      return;
    }

    //On décode le token
    const decodedToken = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET_KEY as string) as {
      id: number;
    };

    //On genere un nouveau token d'accès
    const newAccessToken = jwt.sign({ id: decodedToken.id }, process.env.JWT_SECRET_KEY as string, {
      expiresIn: '1h',
    });

    //On envoie le nouvel accessToken dans un cookie qui ressemblera à :
    // accessToken: <TOKEN>
    res.cookie('accessToken', newAccessToken, {
      //On lui dis que JS n'y aura pas accès
      httpOnly: true,
      //On lui dis qu'il ne sera pas utilisé qu'avec du HTTPS
      secure: false,
      //Ici on lui indique si il est sur le même domaine ou non (dans notre cas non)
      sameSite: 'lax',
      //Sa durée de vie:
      maxAge: 60 * 60 * 1000,
    });

    res.status(200).json({ message: 'Token raffraichi !' });
    return;
  } catch (err: any) {
    console.error(err);
    res.status(401).json({ message: 'Refresh token expiré ou invalide' });
    return;
  }
}

//* ===================== Gestion de la deconnexion et suppression des cookies ==========================
export async function logout(_req: Request, res: Response): Promise<void> {
  //Au logout je supprime les cookies.
  res.clearCookie('accessToken');
  res.clearCookie('csrfToken');
  res.clearCookie('refreshToken');
  res.status(204).json({ status: 204, message: 'Vous avez été déconnecté' });
}

//* ===================== Gestion de l'activation des comptes après inscription ==========================
export async function activateAccount(req: Request, res: Response) {
  try {
    const { token } = req.params;
    // On récupère l'utilisateur avec le token de vérification
    const user = await User.findOne({ where: { verificationToken: token } });
    if (!user) {
      res.status(404).json({ message: 'Token invalide', status: 404 });
      return;
    }
    // On vérifie que le compte n'est pas déjà activé
    if (user.is_verified) {
      res.status(400).json({ message: 'Compte déjà activé', status: 400 });
      return;
    }
    // On met à jour le compte, on met is_verified à true et on vide le verificationToken
    const updatedUser = await User.update(
      { is_verified: true, verificationToken: '' },
      { where: { id: user.id } },
    );
    // On vérifie que le compte a bien été activé
    if (!updatedUser) {
      res.status(400).json({ message: "Impossible d'activer le compte", status: 400 });
      return;
    }
    // On envoie un message de confirmation
    res.status(200).json({ message: 'Votre compte est activé !', status: 200 });
    return;
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur', status: 500 });
    return;
  }
}

//* ===================== Gestion de l'oubli du mot de passe ==========================
export async function forgotPassword(req: Request, res: Response) {
  try {
    const { email } = req.body as { email: string };
    // On récupère l'utilisateur avec l'email
    const user = await User.findOne({ where: { email } });
    // On vérifie que l'utilisateur existe
    if (!user) {
      // On met un code 200 pour éviter les attaques par force brute
      res.status(200).json({ message: 'Utilisateur non trouvé' });
      return;
    }
    // On génère un token de reinitialisation
    const resetToken = crypto.randomBytes(32).toString('hex');
    // On met à jour le compte, on met resetToken et on met resetTokenExpiry à la date actuelle + 1h
    await User.update(
      { resetToken, resetTokenExpiry: new Date(Date.now() + 3600000) },
      { where: { id: user.id } },
    );

    // On envoie un email de reinitialisation
    await sendPasswordResetEmail(user, resetToken);
    res.status(200).json({ message: 'Email de reinitialisation envoyé' });
    return;
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
    return;
  }
}

//* ===================== Gestion de la reinitialisation du mot de passe ==========================
export async function resetPassword(req: Request, res: Response) {
  try {
    const { token } = req.params;
    // On récupère l'utilisateur avec le token de reinitialisation
    const user = await User.findOne({ where: { resetToken: token } });
    const currentDate = new Date();
    // On vérifie que l'utilisateur existe
    if (!user) {
      res.status(404).json({ message: 'Impossible de reinitialiser le mot de passe' });
      return;
    }

    // On vérifie que le token n'est pas expiré
    if (user.resetTokenExpiry && currentDate > user.resetTokenExpiry) {
      await User.update(
        { resetToken: '', resetTokenExpiry: undefined },
        { where: { id: user.id } },
      );

      res.status(400).json({ message: 'Le lien de reinitialisation a expiré' });
      return;
    }

    const { password } = req.body as { password: string };
    // On vérifie que le mot de passe est valide
    const passwordValidation = passwordSchema.safeParse(password);

    if (!passwordValidation.success) {
      const messages = passwordValidation.error.errors.map((error) => error.message);
      res.status(400).json({ messages });
      return;
    }

    // On hash le mot de passe
    const hashedPassword = await argon2.hash(password);
    // On met à jour le compte, on met le mot de passe hashé et on vide le resetToken et le resetTokenExpiry
    await User.update(
      { password: hashedPassword, resetToken: '', resetTokenExpiry: undefined },
      { where: { id: user.id } },
    );
    // On envoie un message de confirmation
    res.status(200).json({ message: 'Mot de passe reinitialisé', status: 200 });
    return;
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
    return;
  }
}
