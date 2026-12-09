
import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "L'API MYNITY fonctionne correctement !",
    timestamp: new Date().toISOString(),
  });
});

export default router;
