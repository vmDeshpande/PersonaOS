import { Router } from "express";
import { analyzeIdentity } from "../controllers/identity-controller";

const router = Router();

router.post("/analyze", analyzeIdentity);

export default router;