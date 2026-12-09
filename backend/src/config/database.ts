
import { Pool } from "pg";
import { env } from "./env";

export const database = new Pool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  database: env.DB_NAME,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export async function testDatabaseConnection(): Promise<void> {
  const result = await database.query(
    "SELECT current_database(), current_user"
  );

  console.log("Connexion PostgreSQL réussie !");
  console.log("Base :", result.rows[0].current_database);
  console.log("Utilisateur :", result.rows[0].current_user);
}
