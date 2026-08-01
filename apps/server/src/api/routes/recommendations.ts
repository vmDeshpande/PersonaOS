import { Router } from "express";
import { notImplementedController } from "../controllers/not-implemented-controller";

export const recommendationsRouter = Router();

recommendationsRouter.all("/", notImplementedController);
