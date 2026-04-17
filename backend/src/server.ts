import express, {
  type Application,
  type Request,
  type Response,
} from 'express';
import { getUserById } from './db/queries/select';

const app: Application = express();
const port = 3000; // The port your express server will be running on.

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// Basic route
app.get('/', (_req: Request, res: Response) => {
  getUserById(1).then((response) => {
    res.json(response[0]);
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
