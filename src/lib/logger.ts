import pino, { Logger } from "pino";
import config from "@/configs/auth";

export const logger: Logger = pino({
  level: config.server.logLevel
});
