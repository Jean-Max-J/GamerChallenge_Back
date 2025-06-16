import { Router } from "express";
import {
  voteChallenge,
  getAllVotesChallenge,
} from "../controllers/voteChallengeController";

const router = Router();

router.post("/voteChallenge", voteChallenge);
router.get("/getvoteChallenge", getAllVotesChallenge);

export default router;
