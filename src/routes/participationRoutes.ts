import { Router } from "express";
import {
  createParticipation,
  getAllParticipations,
} from "../controllers/participationController";

const router = Router();

router.post("/participation/create", createParticipation);
router.get("/participations", getAllParticipations);

export default router;
