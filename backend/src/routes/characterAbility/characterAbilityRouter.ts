import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import z from 'zod';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import {
  getCharacterAbilitiesByCharacterId,
  updateCharacterAbility,
} from './characterAbilityHandler';
import {
  characterAbilitiesByCharacterIdResponseSchema,
  characterAbilityUpdateRequestSchema,
} from '@shared/index';
import { characterAbilitiesSelectSchema } from '@shared/db/schema/characterAbilities';
import { openApiErrorResponseSchema } from '../../openAPI/generateOpenApi';

export const characterAbilityRouter = Router();
export const characterAbilityRegistry = new OpenAPIRegistry();

characterAbilityRegistry.registerPath({
  method: 'get',
  path: '/{id}',
  tags: ['Character Ability'],
  request: {
    params: z.object({
      id: z.coerce.number(),
    }),
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: characterAbilitiesByCharacterIdResponseSchema,
      description: 'Abilities for the given character',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterAbilityRegistry.registerPath({
  method: 'patch',
  path: '/{id}',
  tags: ['Character Ability'],
  request: {
    params: z.object({
      id: z.coerce.number(),
    }),
    body: {
      content: {
        'application/json': {
          schema: characterAbilityUpdateRequestSchema,
        },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Character ability not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: characterAbilitiesSelectSchema,
      description: 'Character ability updated successfully',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterAbilityRouter.get('/:id', getCharacterAbilitiesByCharacterId);
characterAbilityRouter.patch('/:id', updateCharacterAbility);
