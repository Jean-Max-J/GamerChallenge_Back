import { Router } from "express";
import voteParticipationController from "../controllers/voteParticipationController";

const router = Router();

router.post("/voteParticipation", voteParticipationController.createVote);
router.get("/getvoteParticipation", voteParticipationController.findAll);

export default router;