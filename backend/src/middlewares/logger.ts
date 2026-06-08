import pino from 'pino';
import { pinoHttp } from 'pino-http';
import { env } from '../utils/env';

const logger = pino({
  level: env.LOG_LEVEL || 'info',
  transport: { target: 'pino-pretty', options: { colorize: true } },
});

export const httpLogger = pinoHttp({
  logger,
  genReqId: req => req.headers['x-request-id'] as string,
  customSuccessMessage: (req, res) =>
    `${req.method} ${req.url} completed with status ${res.statusCode}`,
  customErrorMessage: (_req, res) => `Request failed with status ${res.statusCode}`,
});
