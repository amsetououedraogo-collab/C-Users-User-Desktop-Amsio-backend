import express from "express";
import { getDisponibilites, addDisponibilite } from "../controllers/disponibiliteController.js";

const router = express.Router();

router.get("/", getDisponibilites);
router.post("/", addDisponibilite);

export default router;
