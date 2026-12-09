
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(3000),

  FRONTEND_URL: z
    .string()
    .url()
    .default("http://localhost:5173"),

  DB_HOST: z.string().default("localhost"),

  DB_PORT: z.coerce.number().int().positive().default(5432),

  DB_NAME: z.string().default("mynity"),

  DB_USER: z.string().default("mynity_user"),

  DB_PASSWORD: z.string().min(1, "Le mot de passe PostgreSQL est obligatoire"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Configuration invalide :",
    parsedEnv.error.flatten().fieldErrors
  );

  process.exit(1);
}

export const env = parsedEnv.data;
