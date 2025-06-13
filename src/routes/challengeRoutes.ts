import { Router } from "express";
import {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} from "../controllers/challengeController";

const routerChallenges = Router();

routerChallenges.post("/", createChallenge);
routerChallenges.get("/challenges", getAllChallenges);
routerChallenges.get("/:id", getChallengeById);
routerChallenges.put("/:id", updateChallenge);
routerChallenges.delete("/:id", deleteChallenge);

export default routerChallenges;
