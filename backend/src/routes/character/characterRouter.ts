import { Router } from 'express';
import {
  getAllCharacter,
  getAllCharactersByPlayer,
  getAllCharactersInCampaign,
  getCharacterById,
  createCharacter,
  deleteCharacter,
  updateCharacter,
  getCharactersByPlayerInCampaign,
} from './characterHandler';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import z from 'zod';
import { StatusCodes } from 'http-status-codes';
import {
  charactersSelectSchema,
  charactersUpdateSchema,
  charactersInsertSchema,
} from '@shared/db/schema/characters';

export const characterRouter = Router();
export const characterRegistry = new OpenAPIRegistry();

characterRegistry.registerPath({
  method: 'get',
  path: '/all',
  tags: ['Character'],
  responses: createApiResponses([
    {
      schema: z.object({}),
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

characterRouter.get('/all', getAllCharacter);

characterRegistry.registerPath({
  method: 'get',
  path: '/:id',
  tags: ['Character'],
  responses: createApiResponses([
    {
      schema: z.object({ error: z.string() }),
      description: 'Character not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: charactersSelectSchema,
      description: 'Character data',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRouter.get('/:id', getCharacterById);

characterRegistry.registerPath({
  method: 'get',
  path: '/campaign/:campaignId',
  tags: ['Character'],
  responses: createApiResponses([
    {
      schema: z.object({ error: z.string() }),
      description: 'campaign not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: z.array(charactersSelectSchema),
      description: 'Characters in given campaign',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRouter.get('/campaign/:campaignId', getAllCharactersInCampaign);

characterRegistry.registerPath({
  method: 'get',
  path: '/player/:player',
  tags: ['Character'],
  responses: createApiResponses([
    {
      schema: z.object({ error: z.string() }),
      description: 'Player not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: z.array(charactersSelectSchema),
      description: 'Characters for given player',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterRouter.get('/player/:player', getAllCharactersByPlayer);

characterRouter.get(
  '/campaign/:campaignId/player/:player',
  getCharactersByPlayerInCampaign
);

// create character

characterRegistry.registerPath({
  method: 'post',
  path: '/',
  tags: ['Character'],
  request: {
    body: {
      content: {
        'application/json': { schema: charactersInsertSchema },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: charactersSelectSchema,
      description: 'Character created',
      statusCode: StatusCodes.CREATED,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Bad Request',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

characterRouter.post('/', createCharacter);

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
      schema: z.object({ error: z.string() }),
      description: 'Character not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Method not allowed',
      statusCode: StatusCodes.METHOD_NOT_ALLOWED,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

characterRouter.patch('/:id', updateCharacter);

// delete character

characterRegistry.registerPath({
  method: 'delete',
  path: '/{id}',
  tags: ['Character'],
  request: {
    params: z.object({
      id: z.coerce.number(),
      player: z.string(),
    }),
  },
  responses: createApiResponses([
    {
      schema: z.object({}),
      description: 'Character deleted',
      statusCode: StatusCodes.NO_CONTENT,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Character not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

characterRouter.delete('/:id', deleteCharacter);
