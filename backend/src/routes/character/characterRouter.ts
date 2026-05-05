import { Router } from 'express';
import {
  getAllCharacter,
  getAllCharactersByPlayer,
  getAllCharactersInCampaign,
  getCharacterById,
  createCharacter,
  deleteCharacter,
  updateCharacter,
} from './characterHandler';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import z from 'zod';
import { StatusCodes } from 'http-status-codes';
import { charactersSelectSchema } from '@shared/db/schema/characters';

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

// create character

characterRouter.post('/', createCharacter);

// update charater

characterRouter.put('/:id', updateCharacter);

// delete character

characterRouter.delete('/:id', deleteCharacter);
