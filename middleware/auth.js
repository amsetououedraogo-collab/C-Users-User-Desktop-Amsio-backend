// backend/src/middleware/auth.js
import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  // Récupérer le header Authorization
  const header = req.headers["authorization"];
  if (!header) {
    return res.status(401).json({ message: "Token manquant" });
  }

  // Format attendu : "Bearer <token>"
  const token = header.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token invalide" });
  }

  try {
    // Vérifier le token avec la clé secrète
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id; // stocker l'id utilisateur dans la requête
    next(); // passer au contrôleur suivant
  } catch (err) {
    return res.status(403).json({ message: "Token invalide ou expiré" });
  }
}
