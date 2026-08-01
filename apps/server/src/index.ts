import { createServer } from "./server";
import { env } from "./config/env";
import { logger } from "./utils/logger";

const app = createServer();

app.listen(env.SERVER_PORT, () => {
  logger.info({ port: env.SERVER_PORT }, "PersonaOS API listening");
});
