import { Router } from 'express';
import { getAllMaterials } from './materialHandler';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import z from 'zod';
import { StatusCodes } from 'http-status-codes';
import { materialSelectSchema } from '@shared/db/schema/materials';
import { openApiErrorResponseSchema } from '../../openAPI/types';

export const materialRouter = Router();
export const materialRegistry = new OpenAPIRegistry();

materialRegistry.registerPath({
  method: 'get',
  path: '/',
  tags: ['Material'],
  responses: createApiResponses([
    {
      schema: z.array(materialSelectSchema),
      description: 'List of all materials',
      statusCode: StatusCodes.OK,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

materialRouter.get('/', getAllMaterials);
