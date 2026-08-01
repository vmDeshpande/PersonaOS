import { Router } from "express";

import { analyzeIdentity } from "../controllers/identity-controller";
import { authMiddleware } from "../../middleware/auth";

const router = Router();

router.post(
  "/analyze",
  authMiddleware,
  analyzeIdentity,
);

export default router;