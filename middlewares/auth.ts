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



//! TODO une function d'authenthification AVEC CSRF