import express from "express";
import { getMedecins, addMedecin } from "../controllers/medecinController.js";

const router = express.Router();

router.get("/", getMedecins);
router.post("/", addMedecin);

export default router;
