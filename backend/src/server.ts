import express, { type Application } from 'express';
import pino from 'pino';
import cors from 'cors';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './auth';
import { httpLogger } from './middlewares/logger';
import { openApiRouter } from './openAPI/openApiRouter';
import { errorHandler } from './middlewares/errorHandler';
import { healthCheckRouter } from './routes/healthCheckRouter';
import { characterRouter } from './routes/character/characterRouter';
import { campaignRouter } from './routes/campaign/campaignRouter';
import { characterCreateRouter } from './routes/characterCreation/characterCreationRouter';
import { characterAbilityRouter } from './routes/characterAbility/characterAbilityRouter';
import { basicStatsRouter } from './routes/basicStats/basicStatsRouter';
import userRouter from './routes/user/userRouter';
import { inventoryRouter } from './routes/inventory/inventoryRouter';
import { materialRouter } from './routes/material/materialRouter';
import { env } from './utils/env';

const app: Application = express();
const logger = pino({ name: 'start server logger' });
const baseApiPath = '/api/v1';

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);

app.all(`${baseApiPath}/auth/*splat`, toNodeHandler(auth));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(httpLogger);
app.use('/health-check', healthCheckRouter);

app.use(`${baseApiPath}/character`, characterRouter);
app.use(`${baseApiPath}/character-create`, characterCreateRouter);
app.use(`${baseApiPath}/character-ability`, characterAbilityRouter);
app.use(`${baseApiPath}/campaign`, campaignRouter);
app.use(`${baseApiPath}/basic-stats`, basicStatsRouter);
app.use(`${baseApiPath}/user`, userRouter);
app.use(`${baseApiPath}/inventory`, inventoryRouter);
app.use(`${baseApiPath}/material`, materialRouter);

app.use('/docs', openApiRouter);

app.use(errorHandler());

export { app, logger };
export default app;
