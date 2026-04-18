import express, { type Router, type Request, type Response } from 'express';
import { getUserById } from '../db/queries/select';

export const testRouter: Router = express.Router();

testRouter.get('/error', (req: Request, res: Response) => {
  req.log.error('An error occurred');
  res.status(500).json({ error: 'Internal Server Error' });
});

testRouter.get('/', (req: Request, res: Response) => {
  getUserById(1).then(response => {
    req.log.info(`Fetched user data`);
    res.status(200).json(response[0]);
  });
});
