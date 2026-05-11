import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// GET toutes les disponibilités avec médecin
router.get("/", async (req, res) => {
  try {
    const disponibilites = await prisma.disponibilite.findMany({
      include: { medecin: true },
    });
    res.json(disponibilites);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// POST ajouter une disponibilité
router.post("/", async (req, res) => {
  const { date, heure, statut, medecinId } = req.body;
  try {
    const newDisponibilite = await prisma.disponibilite.create({
      data: { date: new Date(date), heure, statut, medecinId },
    });
    res.json(newDisponibilite);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
