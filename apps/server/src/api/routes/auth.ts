import { Router } from "express";
import { notImplementedController } from "../controllers/not-implemented-controller";

export const authRouter = Router();

authRouter.all("/", notImplementedController);
