import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Récupérer tous les utilisateurs
export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// Récupérer un utilisateur par ID
export const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user) return res.status(404).json({ error: "Utilisateur non trouvé" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// Créer un utilisateur
export const addUser = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const newUser = await prisma.user.create({
      data: { email, password, role },
    });
    res.json(newUser);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// Supprimer un utilisateur
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({ where: { id: Number(id) } });
    res.json({ message: "Utilisateur supprimé" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
