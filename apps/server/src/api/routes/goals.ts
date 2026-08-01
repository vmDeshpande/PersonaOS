import { Router } from "express";
import { notImplementedController } from "../controllers/not-implemented-controller";

export const goalsRouter = Router();

goalsRouter.all("/", notImplementedController);
