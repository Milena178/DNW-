import express, { type Application, type Request, type Response } from 'express';
import { getUserById } from './db/queries/select';
import { pinoLogger } from './middlewares/logger';
import pino from 'pino';

const app: Application = express();
const logger = pino({ name: 'start server logger' });

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(pinoLogger());

app.get('/', (req: Request, res: Response) => {
  getUserById(1).then(response => {
    req.log.info(`Fetched user data`);
    res.json(response[0]);
  });
});

app.get('/error', (req: Request, res: Response) => {
  req.log.error('An error occurred');
  res.status(500).json({ error: 'Internal Server Error' });
});

export { app, logger };
