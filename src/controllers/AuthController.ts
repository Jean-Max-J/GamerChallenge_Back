// avoir l'auto completion ts
import { Request, Response } from 'express';
// Pour hasher et sécuriser le mdp
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import User from '../models/User';  
// Je recup la clé secrete et la string dit à ts que c'est pas undefined


// ** Créer un compte
export async function signUp(req: Request, res: Response): Promise<void> {
  try {
    // Forcer ts à considèrer req.body comme un objet contenant ces champs
    const { username, firstname, lastname, email, password } = req.body as {
      username: string; 
      firstname: string;
      lastname: string; 
      email: string;
      password: string;
  };

    // Hashage du mot de passe
    const hashed = await argon2.hash(password);

    //le new user est stocké dans la bdd via Sequelzie 
    const user = await User.create({
      username,
      firstname,
      lastname,
      email,
      password: hashed, // le mdp sera remplacé par le hash généré par argon2
      is_verified: false, // Je laisse sur false ? le compte ne sera pas vérifié par défaut
      created_at: new Date(),
      avatar: ''
    });

    // On ne renvoit pas le mdp pour ne pas le renvoyer au client
    const UserData = user.toJSON();
    delete (UserData as any).password;

   res.status(201).json({ user: UserData });
   return 

  } catch (err: any) {
    console.error(err);
    // Erreur si la création ne se fait pas
    res.status(400).json({ message: err.message });
    return 
  }
}

// ** Se connecter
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
      return 
    }

    // On vérifie que le mdp correspond bien au hash sinon message erreur
    const valid = await argon2.verify(user.password, password);
    if (!valid) {
     res.status(401).json({ message: '🫢 Attention, tes identifiants sont incorrects' });
     return 
    }

      //! TODO - On modifie en access token 
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET_KEY as string, {
      expiresIn: '1h',
    });
   
    //! TODO - On crée le token CSRF et l'envoi (on va utilisé le package crypto à installer je pense ou du random UUID)

    const refreshToken = jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET_KEY as string,
    { expiresIn: "7d" }
  );


    const UserData = user.toJSON();
    delete (UserData as any).password; // ne pas renvoyer le mdp au client

    res.json({ token, user: UserData });
    return 
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
    return 
  }
}

 //! Todo méthode qui verifie si l'user est connecté pour lancer le decryptage du token & envoyé les données de l'utilisateur (pas obligatoire a voir si on en a besoin)
 //! TODO - crée une méthode qui refresh le token