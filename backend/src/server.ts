
import app from "./app";
import { env } from "./config/env";
import { testDatabaseConnection } from "./config/database";

const server = app.listen(env.PORT, "0.0.0.0", () => {
  console.log("--------------------------------");
  console.log("       MYNITY API");
  console.log("--------------------------------");
  console.log(`Serveur démarré sur le port ${env.PORT}`);
  console.log(`Environnement : ${env.NODE_ENV}`);
  console.log("--------------------------------");

  // Test de connexion à PostgreSQL
  void testDatabaseConnection().catch((error: unknown) => {
    console.error("Erreur de connexion PostgreSQL :", error);
  });
});

// Arrêt propre du serveur
const shutdown = () => {
  console.log("Arrêt du serveur MYNITY...");

  server.close(() => {
    console.log("Serveur arrêté.");
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
