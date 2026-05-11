import express from "express";
import { getAdminDashboard, getMedecinDashboard, getPatientDashboard } from "../controllers/dashboardController.js";

const router = express.Router();
router.get("/admin", getAdminDashboard);
router.get("/medecin", getMedecinDashboard);
router.get("/patient", getPatientDashboard);

export default router;

