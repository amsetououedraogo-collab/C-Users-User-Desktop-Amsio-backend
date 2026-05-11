import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Récupérer tous les médecins
export const getMedecins = async (req, res) => {
  try {
    const medecins = await prisma.medecin.findMany({
      include: { disponibilites: true }, // inclut les disponibilités liées
    });
    res.json(medecins);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// Ajouter un médecin
export const addMedecin = async (req, res) => {
  const { nom, specialite } = req.body;
  try {
    const newMedecin = await prisma.medecin.create({
      data: { nom, specialite },
    });
    res.json(newMedecin);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
