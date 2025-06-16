import * as dotenv from "dotenv";
import type { NextFunction, Request, Response } from "express";
import * as jwt from "jsonwebtoken";
import type { reqUser } from "../src/@types/userReq";

dotenv.config();

export const authenticate = (req: Request,res:Response, next: NextFunction ): void => {
    const authHeader = req.headers.authorization; 
    if (!authHeader) {
        res.status(401).json({error: "vous n'êtes pas connecté !"})
        return;
    }
   const token = authHeader.split(' ')[1]// je recup la premiere partie du header
   try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY as string) as reqUser;
       req.user = decoded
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

//! TODO une function de verification de CSRF

//! TODO une function d'authenthification AVEC CSRF