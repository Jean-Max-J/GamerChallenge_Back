import { Router } from "express";
import {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} from "../controllers/challengeController";

const router = Router();

router.post("/", createChallenge);
router.get("/", getAllChallenges);
router.get("/:id", getChallengeById);
router.put("/:id", updateChallenge);
router.delete("/:id", deleteChallenge);

export default router;
