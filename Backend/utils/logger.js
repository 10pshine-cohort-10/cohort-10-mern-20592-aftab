import pino from "pino";

const logger = pino({
  level: process.env.LOG_LEVEL || "info",

  redact: [
    "password",
    "confirmPassword",
    "req.headers.authorization",
  ],

  timestamp: pino.stdTimeFunctions.isoTime,
});

export default logger;