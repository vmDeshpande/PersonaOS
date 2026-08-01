import { Router } from "express";
import { notImplementedController } from "../controllers/not-implemented-controller";

export const usersRouter = Router();

usersRouter.all("/", notImplementedController);
