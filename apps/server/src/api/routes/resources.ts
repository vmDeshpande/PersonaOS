import { Router } from "express";
import { notImplementedController } from "../controllers/not-implemented-controller";

export const resourcesRouter = Router();

resourcesRouter.all("/", notImplementedController);
