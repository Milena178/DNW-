import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import {
  createCharacter,
  getAbilitiesForCharacter,
  validateGeneralCharacterData,
} from './characterCreationHandler';
import { requireAuth } from '../../middlewares/requireAuth';
import {
  createCharacterResponseSchema,
  createCharacterRequestSchema,
  generalDataValidationRequestSchema,
  generalDataValidationResponseSchema,
  mainAbilitiesCharacterRequestSchema,
  mainAbilitiesCharacterResponseSchema,
} from '@shared/index';
import { openApiErrorResponseSchema } from '../../openAPI/generateOpenApi';

export const characterCreateRouter = Router();
export const characterCreateRegistry = new OpenAPIRegistry();

characterCreateRegistry.registerPath({
  method: 'get',
  path: '/abilities',
  tags: ['Character Creation'],
  request: {
    query: mainAbilitiesCharacterRequestSchema,
  },
  responses: createApiResponses([
    {
      schema: openApiErrorResponseSchema,
      description: 'Bad Request',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: mainAbilitiesCharacterResponseSchema,
      description: 'Abilities and initial stats for character creation',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterCreateRegistry.registerPath({
  method: 'post',
  path: '/validate/general-data',
  tags: ['Character Creation'],
  request: {
    body: {
      content: {
        'application/json': {
          schema: generalDataValidationRequestSchema,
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
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: generalDataValidationResponseSchema,
      description: 'Validation result for general character data',
      statusCode: StatusCodes.OK,
    },
  ]),
});

characterCreateRegistry.registerPath({
  method: 'post',
  path: '/create',
  tags: ['Character Creation'],
  request: {
    body: {
      content: {
        'application/json': {
          schema: createCharacterRequestSchema,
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
      description: 'Invalid Request Body',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: openApiErrorResponseSchema,
      description: 'Internal Server Error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
    {
      schema: createCharacterResponseSchema,
      description: 'Character created successfully',
      statusCode: StatusCodes.CREATED,
    },
  ]),
});

characterCreateRouter.get('/abilities', requireAuth, getAbilitiesForCharacter);
characterCreateRouter.post(
  '/validate/general-data',
  requireAuth,
  validateGeneralCharacterData
);
characterCreateRouter.post('/create', requireAuth, createCharacter);
