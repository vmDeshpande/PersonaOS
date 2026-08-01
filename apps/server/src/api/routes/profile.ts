import { Router } from "express";
import { notImplementedController } from "../controllers/not-implemented-controller";

export const profileRouter = Router();

profileRouter.all("/", notImplementedController);
