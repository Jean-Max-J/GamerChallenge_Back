import { Router } from "express";
import {
  createParticipation,
  getAllParticipations,
  getParticipationById,
} from "../controllers/participationController";

const router = Router();

router.post("/participation/create", createParticipation);
router.get("/participations", getAllParticipations);
router.get("/participations/:id", getParticipationById);

export default router;
