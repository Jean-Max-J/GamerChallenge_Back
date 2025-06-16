import type { NextFunction, Request, Response } from "express";
import * as jwt from "jsonwebtoken";

export const authenticate = (req: Request,res:Response, next: NextFunction ): void => {
    try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
        res.status(401).json({error: "vous n'êtes pas connecté !"})
        return;
    }

      const decoded = jwt.verify(accessToken, process.env.JWT_SECRET_KEY as string) as {id: number};

       req.userId = decoded.id
       next();
   } 
   
   catch (err) {
       if (err instanceof jwt.TokenExpiredError || err instanceof jwt.JsonWebTokenError)
       {
        res.status(401).json({
       error: "Problème lié au token"})
       return;
       };
    res.status(500).json({ error: (err as Error).message})
   }
}

//* Function de validation du CSRF token

export const validateCsrfToken = (req: Request, res: Response, next: NextFunction): void => {
    try{
        //Si la méthode est GET a l'appel de la route, on a pas besoin du CSRF
        //Donc on passe directe à la suite
        if(req.method === 'GET'){
            return next();
        }
    
        //On recup le CSRF dans le HEADER 
        const csrfToken = req.headers['x-csrf-token']
    
        if (!csrfToken) {
            res.status(403).json({ error: "CSRF token manquant" });
            return;
        }
    
        //  On recupere le CSRF du cookie 
        const csrfTokenCookie = req.cookies.csrfToken;
    
        //On verifie que les deux soient les mêmes
        if (csrfToken !== csrfTokenCookie) {
            res.status(403).json({ error: "CSRF token invalide" });
            return;
        }
 
        next();
    }catch(err){
        res.status(401).json({message: 'Token CSRF invalide'})
    }
};

//* Fonction d'authentification avec la fonction d'auth & du verify CSRF
export const authenthicateAndCsrf = (req: Request, res: Response, next: NextFunction): void => {
    authenticate(req, res, (err) => {
        if (err) return;
// Pour récupèrer les params de la fonction de CSRF | Mettre next dans les params

        validateCsrfToken(req, res, next);
    });
}



