import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import express, { type Request, type Response, type Router } from 'express';
import { z } from 'zod';
import { createApiResponses } from '../openAPI/openApiResponseBuilder';
import { StatusCodes } from 'http-status-codes';

export const healthCheckRegistry = new OpenAPIRegistry();
export const healthCheckRouter: Router = express.Router();

healthCheckRegistry.registerPath({
  method: 'get',
  path: '/health-check',
  tags: ['Health Check'],
  responses: createApiResponses([
    {
      schema: z.null(),
      description: 'Service is healthy',
      statusCode: StatusCodes.OK,
    },
  ]),
});

healthCheckRouter.get('/', (_req: Request, res: Response) => {
  res.status(StatusCodes.OK).send("I'm healthy!");
});
