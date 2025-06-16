// avoir l'auto completion ts
import { Request, Response } from 'express';
// Pour hasher et sécuriser le mdp
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import User from '@/models/User';  
// Je recup la clé secrete et la string dit à ts que c'est pas undefined


// ** Créer un compte
export async function signUp(req: Request, res: Response) {
  try {
    // Forcer ts à considèrer req.body comme un objet contenant ces champs
    const { pseudo, firstname, lastname, email, password } = req.body as {
      pseudo: string; 
      firstname: string;
      lastname: string; 
      email: string;
      password: string;
  };

    // Hashage du mot de passe
    const hashed = await argon2.hash(password);

    //le new user est stocké dans la bdd via Sequelzie 
    const user = await User.create({
        pseudo,
        firstname,
        lastname,
        email,
        password: hashed, // le mdp sera remplacé par le hash généré par argon2
        isVerified: false, // Je laisse sur false ? le compte ne sera pas vérifié par défaut
        registration: new Date(),
        id: 0 // sera ajouté par sequlize
    });

    // On ne renvoit pas le mdp pour ne pas le renvoyer au client
    const UserData = user.toJSON();
    delete (UserData as any).password;

    return res.status(201).json({ user: UserData });
  } catch (err: any) {
    console.error(err);
    // Erreur si la création ne se fait pas
    return res.status(400).json({ message: err.message });
  }
}

// ** Se connecter
export async function login(req: Request, res: Response) {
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
      return res.status(401).json({ message: '🫢 Attention, tes identifiants sont incorrects' });
    }

    // On vérifie que le mdp correspond bien au hash sinon message erreur
    const valid = await argon2.verify(user.password, password);
    if (!valid) {
      return res.status(401).json({ message: '🫢 Attention, tes identifiants sont incorrects' });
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

    return res.json({ token, user: UserData });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur' });
  }
}

 //! Todo méthode qui verifie si l'user est connecté pour lancer le decryptage du token & envoyé les données de l'utilisateur (pas obligatoire a voir si on en a besoin)
 //! TODO - crée une méthode qui refresh le token