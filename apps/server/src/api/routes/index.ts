import { Router } from "express";

import { agentsRouter } from "./agents";
import { authRouter } from "./auth";
import { goalsRouter } from "./goals";
import { habitsRouter } from "./habits";
import identityRouter from "./identity";
import { profileRouter } from "./profile";
import { recommendationsRouter } from "./recommendations";
import { reflectionsRouter } from "./reflections";
import { resourcesRouter } from "./resources";
import { usersRouter } from "./users";
import roadmapRouter from "./roadmap";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/users", usersRouter);

apiRouter.use("/identity", identityRouter);

apiRouter.use("/roadmap", roadmapRouter);

apiRouter.use("/profile", profileRouter);
apiRouter.use("/goals", goalsRouter);
apiRouter.use("/habits", habitsRouter);
apiRouter.use("/recommendations", recommendationsRouter);
apiRouter.use("/resources", resourcesRouter);
apiRouter.use("/reflections", reflectionsRouter);
apiRouter.use("/agents", agentsRouter);
