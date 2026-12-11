import { rateLimit } from "express-rate-limit";
import type { Request, Response } from "express";
import { randomBytes, createHash } from "node:crypto";
import { env } from "../config/env";
import { Router } from "express";
import { z } from "zod";
import argon2 from "argon2";

import { database } from "../config/database";

const router = Router();
type AuthenticatedUser = {
  id: string;
  email: string;
  username: string;
};
async function requireAuthentication(
  req: Request,
  res: Response,
  next: () => void
): Promise<void> {
  const token = req.cookies?.mynity_session;

  if (!token || typeof token !== "string") {
    res.status(401).json({
      success: false,
      message: "Tu dois être connecté.",
    });
    return;
  }

  const tokenHash = createHash("sha256")
    .update(token)
    .digest("hex");

  try {
    const result = await database.query(
      `SELECT
         users.id,
         users.email,
         users.username
       FROM user_sessions
       INNER JOIN users ON users.id = user_sessions.user_id
       WHERE user_sessions.token_hash = $1
         AND user_sessions.expires_at > NOW()
         AND user_sessions.revoked_at IS NULL
         AND users.account_status = 'active'
       LIMIT 1`,
      [tokenHash]
    );

    const user = result.rows[0] as AuthenticatedUser | undefined;

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Session invalide ou expirée.",
      });
      return;
    }

    res.locals.user = user;
    next();
  } catch (error) {
    console.error("Erreur de vérification de session :", error);

    res.status(500).json({
      success: false,
      message: "Impossible de vérifier la session.",
    });
  }
}

const registerSchema = z.object({
  email: z.string().trim().email().max(254),

  username: z
    .string()
    .trim()
    .min(3)
    .max(24)
    .regex(/^[a-zA-Z0-9_]+$/),

  password: z.string().min(12).max(128),

  birth_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((value) => {
      const date = new Date(`${value}T00:00:00.000Z`);

      return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
      );
    }),
});

router.post("/register", async (req, res) => {
  const validation = registerSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Les informations fournies sont invalides.",
      errors: validation.error.flatten().fieldErrors,
    });
  }

  const { email, username, password, birth_date } = validation.data;

  const client = await database.connect();

  try {
    const passwordHash = await argon2.hash(password, {
      type: argon2.argon2id,
    });

    await client.query("BEGIN");

    const userResult = await client.query(
      `INSERT INTO users (
        email,
        username,
        password_hash,
        birth_date
      )
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, username, created_at`,
      [email.toLowerCase(), username, passwordHash, birth_date]
    );

    const user = userResult.rows[0];

    await client.query(
      "INSERT INTO profiles (user_id) VALUES ($1)",
      [user.id]
    );

    await client.query("COMMIT");

    return res.status(201).json({
      success: true,
      message: "Compte créé avec succès.",
      user,
    });
  } catch (error: unknown) {
    await client.query("ROLLBACK");

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      return res.status(409).json({
        success: false,
        message: "Cet email ou ce pseudo est déjà utilisé.",
      });
    }

    console.error("Erreur lors de l'inscription :", error);

    return res.status(500).json({
      success: false,
      message: "Une erreur est survenue lors de la création du compte.",
    });
  } finally {
    client.release();
  }
});


const loginSchema = z.object({
  identifier: z.string().trim().min(3).max(254),
  password: z.string().min(1).max(128),
});

router.post("/login", async (req, res) => {
  const validation = loginSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Informations de connexion invalides.",
    });
  }

  const { identifier, password } = validation.data;
  const client = await database.connect();
  let transactionStarted = false;

  try {
    await client.query("BEGIN");
    transactionStarted = true;

const result = await client.query(
  `SELECT id, email, username, password_hash, account_status
   FROM users
   WHERE LOWER(BTRIM(email)) = LOWER($1)
      OR LOWER(BTRIM(username)) = LOWER($1)
   LIMIT 1`,
  [identifier]
);

    const user = result.rows[0];

    const passwordMatches = user
      ? await argon2.verify(user.password_hash, password)
      : false;

    if (!user || !passwordMatches) {
      await client.query(
        `INSERT INTO authentication_events
         (user_id, event_type, ip_address, user_agent)
         VALUES ($1, 'login_failure', $2, $3)`,
        [
          user?.id ?? null,
          req.ip ?? null,
          req.get("user-agent") ?? null,
        ]
      );

      await client.query("COMMIT");
      transactionStarted = false;

      return res.status(401).json({
        success: false,
        message: "Identifiant ou mot de passe incorrect.",
      });
    }

    if (user.account_status !== "active") {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Ce compte ne peut pas se connecter.",
      });
    }

    const token = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const expiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    await client.query(
      `INSERT INTO user_sessions
       (user_id, token_hash, ip_address, user_agent, expires_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        user.id,
        tokenHash,
        req.ip ?? null,
        req.get("user-agent") ?? null,
        expiresAt,
      ]
    );

    await client.query(
      `INSERT INTO authentication_events
       (user_id, event_type, ip_address, user_agent)
       VALUES ($1, 'login_success', $2, $3)`,
      [
        user.id,
        req.ip ?? null,
        req.get("user-agent") ?? null,
      ]
    );

    await client.query("COMMIT");
    transactionStarted = false;

    res.cookie("mynity_session", token, {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Connexion réussie.",
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    if (transactionStarted) {
      await client.query("ROLLBACK").catch(() => undefined);
    }

    console.error("Erreur de connexion :", error);

    return res.status(500).json({
      success: false,
      message: "Une erreur est survenue pendant la connexion.",
    });
  } finally {
    client.release();
  }
});
router.get("/me", requireAuthentication, (_req, res) => {
  const user = res.locals.user as AuthenticatedUser;

  return res.status(200).json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      username: user.username,
    },
  });
});
router.post("/logout", requireAuthentication, async (_req, res) => {
  const user = res.locals.user as AuthenticatedUser;
  const token = _req.cookies?.mynity_session;

  if (!token || typeof token !== "string") {
    return res.status(401).json({
      success: false,
      message: "Aucune session active.",
    });
  }

  const tokenHash = createHash("sha256")
    .update(token)
    .digest("hex");

  try {
    await database.query(
      `UPDATE user_sessions
       SET revoked_at = NOW()
       WHERE token_hash = $1
         AND user_id = $2
         AND revoked_at IS NULL`,
      [tokenHash, user.id]
    );

    res.clearCookie("mynity_session", {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Déconnexion réussie.",
    });
  } catch (error) {
    console.error("Erreur de déconnexion :", error);

    return res.status(500).json({
      success: false,
      message: "Impossible de terminer la session.",
    });
  }
});

export default router;