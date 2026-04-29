import { Router } from 'express';
import {
  getAllCharacter,
  getAllCharactersByPlayer,
  getAllCharactersInCampaign,
  getCharacterById,
} from './character.handler';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import z from 'zod';
import { charactersSelectSchema } from '../../db/schema/characters';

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
      statusCode: 500,
    },
    {
      schema: z.array(charactersSelectSchema),
      description: 'List of all characters',
      statusCode: 200,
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
      statusCode: 404,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: 500,
    },
    {
      schema: charactersSelectSchema,
      description: 'Character data',
      statusCode: 200,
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
      statusCode: 404,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: 500,
    },
    {
      schema: z.array(charactersSelectSchema),
      description: 'Characters in given campaign',
      statusCode: 200,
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
      statusCode: 404,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal Server Error',
      statusCode: 500,
    },
    {
      schema: z.array(charactersSelectSchema),
      description: 'Characters for given player',
      statusCode: 200,
    },
  ]),
});

characterRouter.get('/player/:player', getAllCharactersByPlayer);
