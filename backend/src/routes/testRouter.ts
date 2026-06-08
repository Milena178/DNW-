import express, { type Router, type Request, type Response } from 'express';
// import { getUserById } from '../db/queries/select';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createApiResponses } from '../openAPI/openApiResponseBuilder';
import z from 'zod';

export const testRegistry = new OpenAPIRegistry();
export const testRouter: Router = express.Router();

testRegistry.registerPath({
  method: 'get',
  path: '/error',
  tags: ['Test'],
  responses: createApiResponses([
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: 500,
    },
  ]),
});

testRouter.get('/error', (req: Request, res: Response) => {
  req.log.error('An error occurred');
  res.status(500).json({ error: 'Internal Server Error' });
});

// testRegistry.registerPath({
//   method: 'get',
//   path: '/',
//   tags: ['Test'],
//   responses: createApiResponses([
//     {
//       schema: z.object({
//         id: z.number(),
//         name: z.string(),
//         age: z.number(),
//         email: z.string(),
//       }),
//       description: 'User data',
//       statusCode: 200,
//     },
//     {
//       schema: z.object({ error: z.string() }),
//       description: 'Internal Server Error',
//       statusCode: 500,
//     },
//   ]),
// });

// testRouter.get('/', (req: Request, res: Response) => {
//   try {
//     getUserById(1).then(response => {
//       req.log.info(`Fetched user data`);
//       res.status(200).json(response[0]);
//     });
//   } catch (err) {
//     req.log.error('An error occurred while fetching user data: ' + (err as Error).message);
//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// });
