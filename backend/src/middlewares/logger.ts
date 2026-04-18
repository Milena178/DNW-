import { pinoHttp } from 'pino-http';

export const pinoLogger = () => {
  return pinoHttp({
    useLevel: process.env.LOG_LEVEL || 'info',
    transport: { target: 'pino-pretty', options: { colorize: true } },
  });
};
