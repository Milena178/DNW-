import { Router } from 'express';
import {
  getAllCharacter,
  getAllCharactersByPlayer,
  getAllCharactersInCampaign,
  getFullCharacterById,
  deleteCharacter,
  updateCharacter,
  getCharactersByPlayerInCampaign,
  getCharacterDetailById,
} from './characterHandler';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import z from 'zod';
import { StatusCodes } from 'http-status-codes';
import {
  charactersSelectSchema,
  charactersUpdateSchema,
} from '@shared/db/schema/characters';
import {
  characterByCampaignIdAndPlayerNameResponseSchema,
  charactersWithPlayerSchema,
  characterWithBasicStatsSchema,
  myCharactersResponseSchema,
} from '@shared/index';
import { requireAuth } from '../../middlewares/requireAuth';
import { openApiErrorResponseSchema } from '../../openAPI/types';

export const characterRouter = Router();
export const characterRegistry = new OpenAPIRegistry();

characterRegistry.registerPath({
  method: 'get',
  path: '/all',
  tags: ['Character'],
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: z.array(charactersSelectSchema),
      description: 'List of all characters',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRegistry.registerPath({
  method: 'get',
  path: '/:id',
  tags: ['Character'],
  request: {
    params: z.object({
      id: z.coerce.number(),
    }),
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Character not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: characterWithBasicStatsSchema,
      description: 'Character data',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRegistry.registerPath({
  method: 'get',
  path: '/campaign/:campaignId',
  tags: ['Character'],
  request: {
    params: z.object({
      campaignId: z.coerce.number(),
    }),
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Invalid campaign ID',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'campaign not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: z.array(charactersWithPlayerSchema),
      description: 'Characters in given campaign',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRegistry.registerPath({
  method: 'get',
  path: '/player',
  tags: ['Character'],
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
      schema: z.array(myCharactersResponseSchema),
      description: 'Characters for the authenticated player',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRegistry.registerPath({
  method: 'get',
  path: '/campaign/:campaignId/for-player',
  tags: ['Character'],
  request: {
    params: z.object({
      campaignId: z.coerce.number(),
    }),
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
      schema: characterByCampaignIdAndPlayerNameResponseSchema,
      description: 'Characters for given player in the campaign',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRouter.get(
  '/campaign/:campaignId/for-player',
  requireAuth,
  getCharactersByPlayerInCampaign
);

// update charater
characterRegistry.registerPath({
  method: 'patch',
  path: '/{id}',
  tags: ['Character'],
  request: {
    params: z.object({
      id: z.coerce.number(),
    }),
    body: {
      content: {
        'application/json': { schema: charactersUpdateSchema },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: charactersSelectSchema,
      description: 'Character updated',
      statusCode: StatusCodes.OK,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Character not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Unauthorized',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Method not allowed',
      statusCode: StatusCodes.METHOD_NOT_ALLOWED,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

// delete character

characterRegistry.registerPath({
  method: 'delete',
  path: '/{id}',
  tags: ['Character'],
  request: {
    params: z.object({
      id: z.coerce.number(),
    }),
  },
  responses: createApiResponses([
    {
      schema: z.object({}),
      description: 'Character deleted',
      statusCode: StatusCodes.NO_CONTENT,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Character not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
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
  ]),
});

characterRegistry.registerPath({
  method: 'get',
  path: '/{id}/detail',
  tags: ['Character'],
  request: {
    params: z.object({ id: z.coerce.number() }),
  },
  responses: createApiResponses([
    {
      schema: characterByCampaignIdAndPlayerNameResponseSchema.element,
      description: 'Character detail (with abilities)',
      statusCode: StatusCodes.OK,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Unauthorized',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Forbidden',
      statusCode: StatusCodes.FORBIDDEN,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Character not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

characterRouter.get('/all', getAllCharacter);
characterRouter.get('/campaign/:campaignId', getAllCharactersInCampaign);
characterRouter.get('/player', requireAuth, getAllCharactersByPlayer);
characterRouter.get('/:id/detail', requireAuth, getCharacterDetailById);
characterRouter.patch('/:id', requireAuth, updateCharacter);
characterRouter.get('/:id', getFullCharacterById);
characterRouter.delete('/:id', requireAuth, deleteCharacter);
