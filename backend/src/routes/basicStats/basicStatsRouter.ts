import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import { requireAuth } from '../../middlewares/requireAuth';
import {
  putAngerStats,
  putFocusStats,
  putHealthStats,
  putManaStats,
} from './basicStatsHandler';
import { basicStatsUpdateSchema } from '@shared/index';
import { characterBasicStatsSelectSchema } from '@shared/db/schema/characterBasicStats';
import { openApiErrorResponseSchema } from '../../openAPI/generateOpenApi';

export const basicStatsRouter = Router();
export const basicStatsRegistry = new OpenAPIRegistry();

const registerBasicStatsPath = (path: string) => {
  basicStatsRegistry.registerPath({
    method: 'put',
    path,
    tags: ['Basic Stats'],
    request: {
      body: {
        content: {
          'application/json': {
            schema: basicStatsUpdateSchema,
          },
        },
      },
    },
    responses: createApiResponses([
      {
        schema: openApiErrorResponseSchema,
        description: 'Unauthorized',
        statusCode: StatusCodes.UNAUTHORIZED,
      },
      {
        schema: openApiErrorResponseSchema,
        description: 'Internal Server Error',
        statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      },
      {
        schema: characterBasicStatsSelectSchema,
        description: 'Basic stats updated successfully',
        statusCode: StatusCodes.OK,
      },
    ]),
  });
};

registerBasicStatsPath('/health');
registerBasicStatsPath('/mana');
registerBasicStatsPath('/focus');
registerBasicStatsPath('/anger');

basicStatsRouter.put('/health', requireAuth, putHealthStats);
basicStatsRouter.put('/mana', requireAuth, putManaStats);
basicStatsRouter.put('/focus', requireAuth, putFocusStats);
basicStatsRouter.put('/anger', requireAuth, putAngerStats);
