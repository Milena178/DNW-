import express, { type Application } from 'express';
import pino from 'pino';
import { httpLogger } from './middlewares/logger';
import { testRouter } from './routes/testRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app: Application = express();
const logger = pino({ name: 'start server logger' });

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(httpLogger);

app.use('/api', testRouter);

app.use(errorHandler);

export { app, logger };
