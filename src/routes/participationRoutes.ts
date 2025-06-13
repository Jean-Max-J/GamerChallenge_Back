import { Router } from "express";
import {
  createParticipation,
  getAllParticipations,
} from "../controllers/participationController";

const router = Router();

router.post("/", createParticipation);
router.get("/", getAllParticipations);

export default router;
