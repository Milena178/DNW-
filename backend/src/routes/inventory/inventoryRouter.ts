import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import { requireAuth } from '../../middlewares/requireAuth';
import {
  addInventoryItem,
  deleteInventoryItem,
  getInventoryByCharacter,
  updateInventoryItem,
} from './inventoryHandler';
import { requireCharacterOwnership } from '../../middlewares/requireCharacterOwnership';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import z from 'zod';
import { StatusCodes } from 'http-status-codes';
import {
  characterInventoryInsertSchema,
  characterInventorySelectSchema,
  characterInventoryUpdateSchema,
  inventoryResponseSchema,
} from '@shared/index';
import { openApiErrorResponseSchema } from '../../openAPI/generateOpenApi';

export const inventoryRouter = Router();
export const inventoryRegistry = new OpenAPIRegistry();

inventoryRegistry.registerPath({
  method: 'get',
  path: '/character/{characterId}',
  tags: ['Inventory'],
  request: {
    params: z.object({
      characterId: z.coerce.number(),
    }),
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Invalid character ID',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: inventoryResponseSchema,
      description: 'List of inventory items for the given character',
      statusCode: StatusCodes.OK,
    },
  ]),
});

inventoryRegistry.registerPath({
  method: 'post',
  path: '/',
  tags: ['Inventory'],
  request: {
    body: {
      content: {
        'application/json': { schema: characterInventoryInsertSchema },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: characterInventorySelectSchema,
      description: 'Inventory item successfully created',
      statusCode: StatusCodes.CREATED,
    },
  ]),
});

inventoryRegistry.registerPath({
  method: 'patch',
  path: '/{id}/character/{characterId}',
  tags: ['Inventory'],
  request: {
    params: z.object({
      id: z.coerce.number(),
      characterId: z.coerce.number(),
    }),
    body: {
      content: {
        'application/json': {
          schema: z.intersection(
            characterInventoryUpdateSchema,
            z.object({ amount: z.number().optional() })
          ),
        },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Bad Request',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Inventory item not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: characterInventorySelectSchema,
      description: 'Inventory item successfully updated/moved',
      statusCode: StatusCodes.OK,
    },
  ]),
});

inventoryRegistry.registerPath({
  method: 'delete',
  path: '/{id}/character/{characterId}',
  tags: ['Inventory'],
  request: {
    params: z.object({
      id: z.coerce.number(),
      characterId: z.coerce.number(),
    }),
    query: z.object({
      amount: z.coerce.number().optional(),
    }),
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Bad Request',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Inventory item not found or unauthorized',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: z.object({}),
      description: 'Inventory item deleted or quantity successfully reduced',
      statusCode: StatusCodes.NO_CONTENT,
    },
  ]),
});

inventoryRouter.get(
  '/character/:characterId',
  requireAuth,
  requireCharacterOwnership,
  getInventoryByCharacter
);
inventoryRouter.post('/', requireAuth, requireCharacterOwnership, addInventoryItem);
inventoryRouter.patch(
  '/:id/character/:characterId',
  requireAuth,
  requireCharacterOwnership,
  updateInventoryItem
);
inventoryRouter.delete(
  '/:id/character/:characterId',
  requireAuth,
  requireCharacterOwnership,
  deleteInventoryItem
);
