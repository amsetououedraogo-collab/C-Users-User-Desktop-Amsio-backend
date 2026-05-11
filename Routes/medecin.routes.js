import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// GET tous les médecins
router.get("/", async (req, res) => {
  try {
    const medecins = await prisma.medecin.findMany();
    res.json(medecins);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// POST ajouter un médecin
router.post("/", async (req, res) => {
  const { nom, specialite } = req.body;
  try {
    const newMedecin = await prisma.medecin.create({
      data: { nom, specialite },
    });
    res.json(newMedecin);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
