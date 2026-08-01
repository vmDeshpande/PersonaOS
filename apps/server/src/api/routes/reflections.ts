import { Router } from "express";
import { notImplementedController } from "../controllers/not-implemented-controller";

export const reflectionsRouter = Router();

reflectionsRouter.all("/", notImplementedController);
