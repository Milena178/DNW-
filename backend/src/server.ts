import express, { type Application } from 'express';
import pino from 'pino';
import { httpLogger } from './middlewares/logger';
import { testRouter } from './routes/testRouter';
import { openApiRouter } from './openAPI/openApiRouter';
import { errorHandler } from './middlewares/errorHandler';
import { healthCheckRouter } from './routes/healthCheckRouter';

const app: Application = express();
const logger = pino({ name: 'start server logger' });

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(httpLogger);

app.use('/health-check', healthCheckRouter);
app.use('/api', testRouter);

app.use('/docs', openApiRouter);

app.use(errorHandler());

export { app, logger };
