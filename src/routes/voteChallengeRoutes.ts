import { Router } from "express";
import {
  voteChallenge,
  getAllVotesChallenge,
} from "../controllers/voteChallengeController";

const router = Router();

router.post("/", voteChallenge);
router.get("/", getAllVotesChallenge);

export default router;
