
import express from "express";
import helmet from "helmet";
import cors from "cors";

import { env } from "./config/env";
import healthRoutes from "./routes/health.routes";

const app = express();

// Désactive l'identification d'Express
app.disable("x-powered-by");

// Protection des en-têtes HTTP
app.use(helmet());

// Autorise uniquement le frontend configuré
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  })
);

// Autorise les requêtes JSON
app.use(express.json({ limit: "1mb" }));

// Route de vérification
app.use("/api/health", healthRoutes);

export default app;
