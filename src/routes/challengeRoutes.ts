import { Router } from "express";
import {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} from "../controllers/challengeController";

const routerChallenges = Router();

routerChallenges.post("/challenges/create", createChallenge);
routerChallenges.get("/challenges", getAllChallenges);
routerChallenges.get("/challenges/:id", getChallengeById);
routerChallenges.put("/challenge/:id", updateChallenge);
routerChallenges.delete("/delete/:id", deleteChallenge);

export default routerChallenges;
