import express, { type Application, type Request, type Response } from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { getUserById } from './db/queries/select';

const logger = pino({ level: 'warn', transport: { target: 'pino-pretty', options: { colorize: true } } });

const app: Application = express();
const port = Number(process.env.PORT) || 3000;

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware for logging HTTP requests
app.use(pinoHttp({ logger }));

app.get('/', (req: Request, res: Response) => {
  getUserById(1).then(response => {
    logger.info(`Fetched user data`);
    res.json(response[0]);
  });
});

app.get('/error', (_req: Request, res: Response) => {
  logger.error('An error occurred');
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
