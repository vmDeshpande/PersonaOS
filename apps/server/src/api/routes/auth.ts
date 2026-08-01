import { Router } from "express";

import {
  login,
  me,
  register,
} from "../controllers/auth-controller";
import { authMiddleware } from "../../middleware/auth";

export const authRouter = Router();

authRouter.post("/register", register);
authRouter.get("/me", authMiddleware, me);
authRouter.post("/login", login);