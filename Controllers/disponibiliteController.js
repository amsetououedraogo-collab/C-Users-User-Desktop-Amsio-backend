import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Récupérer toutes les disponibilités
export const getDisponibilites = async (req, res) => {
  try {
    const disponibilites = await prisma.disponibilite.findMany({
      include: { medecin: true }, // inclut le médecin lié
    });
    res.json(disponibilites);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// Ajouter une disponibilité
export const addDisponibilite = async (req, res) => {
  const { date, heure, statut, medecinId } = req.body;
  try {
    const newDisponibilite = await prisma.disponibilite.create({
      data: {
        date: new Date(date),
        heure,
        statut,
        medecinId,
      },
    });
    res.json(newDisponibilite);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
