// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Import des routes
import userRoutes from "./routes/user.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import authRoutes from "./routes/auth.routes.js";
import patientRoutes from "./routes/patient.routes.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import medecinRoutes from "./routes/medecin.routes.js";
import disponibiliteRoutes from "./routes/disponibilite.routes.js";

dotenv.config({ quiet: true });

const app = express();
app.use(cors());
app.use(express.json());

// Brancher les routes
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/medecins", medecinRoutes);
app.use("/api/disponibilites", disponibiliteRoutes);

// Port
const port = process.env.PORT || 5000;
app.listen(port, "0.0.0.0", () => {
  console.log(`✅ Backend démarré sur http://localhost:${port}`);
});
