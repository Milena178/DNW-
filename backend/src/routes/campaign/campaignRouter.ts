import { Router } from 'express';
import {
  getAllCampaigns,
  getCampaignById,
  getArchivedCampaigns,
  joinCampaign,
  leaveCampaign,
  getCampaignPlayers,
  kickPlayer,
} from './campaignHandler';
import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createApiResponses } from '../../openAPI/openApiResponseBuilder';
import z from 'zod';
import { StatusCodes } from 'http-status-codes';
import { campaignSelectSchema } from '@shared/db/schema/campaigns';
import { requireAuth } from '../../middlewares/requireAuth';
import { userCampaignSelectSchema } from '@shared/index';
import multer from 'multer';
import {
  createCampaign,
  deleteCampaign,
  patchCampaignArchiveStatus,
  updateCampaign,
} from './campaignManageHandler';

export const campaignRouter = Router();
export const campaignRegistry = new OpenAPIRegistry();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

campaignRegistry.registerPath({
  method: 'get',
  path: '/all',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: z.array(campaignSelectSchema),
      description: 'A list of all campaigns',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'get',
  path: '/archive',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: z.array(campaignSelectSchema),
      description: 'A list of archived campaigns',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'get',
  path: '/:id',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: campaignSelectSchema,
      description: 'A single campaign',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Invalid Request ID',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Campaign not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'get',
  path: '/:id/players',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          role: z.enum(['dm', 'player']),
        })
      ),
      description: 'A list of all users/players in the campaign',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Invalid campaign ID',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Not authenticated',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'patch',
  path: '/:id/archive',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: campaignSelectSchema,
      description: 'Updated campaign',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Campaign not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'post',
  path: '/',
  tags: ['Campaign'],
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: z.object({
            title: z.string().min(3),
            description: z.string().optional(),
            image: z.any().optional(),
          }),
        },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: campaignSelectSchema,
      description: 'Campaign successfully created',
      statusCode: StatusCodes.CREATED,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Invalid Request Body',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Not authenticated',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'post',
  path: '/join',
  tags: ['Campaign'],
  request: {
    body: {
      content: {
        'application/json': {
          schema: z.object({
            campaignId: z.number(),
          }),
        },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: z.object({
        success: z.boolean(),
        data: userCampaignSelectSchema,
      }),
      description: 'Successfully joined the campaign',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Invalid data',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Not authenticated',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Campaign not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'User is already a member of this campaign',
      statusCode: StatusCodes.CONFLICT,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'patch',
  path: '/:id',
  tags: ['Campaign'],
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: z.object({
            title: z.string().optional(),
            description: z.string().optional(),
            removeImage: z.string().optional(),
            image: z.any().optional(),
          }),
        },
      },
    },
  },
  responses: createApiResponses([
    {
      schema: z.object({
        success: z.boolean(),
        data: campaignSelectSchema,
      }),
      description: 'Campaign successfully updated',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Invalid Request Body or ID',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Not authenticated',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Forbidden - Only the DM can edit the campaign',
      statusCode: StatusCodes.FORBIDDEN,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Campaign not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'delete',
  path: '/:id',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: campaignSelectSchema,
      description: 'Campaign successfully deleted',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Invalid Request ID',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Campaign not found',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'delete',
  path: '/:id/leave',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: z.object({
        success: z.boolean(),
        message: z.string(),
        data: userCampaignSelectSchema,
      }),
      description: 'Successfully left the campaign',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Invalid campaign id',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Not authenticated',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Forbidden - DM cannot leave their own campaign',
      statusCode: StatusCodes.FORBIDDEN,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'User is not in this campaign',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRegistry.registerPath({
  method: 'delete',
  path: '/:id/players/:playerId',
  tags: ['Campaign'],
  responses: createApiResponses([
    {
      schema: z.object({
        success: z.boolean(),
        message: z.string(),
        data: userCampaignSelectSchema,
      }),
      description: 'Player and their character successfully removed',
      statusCode: StatusCodes.OK,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string().optional() }),
      description: 'Invalid IDs or DM trying to kick themselves',
      statusCode: StatusCodes.BAD_REQUEST,
    },
    {
      schema: z.object({ error: z.string() }),
      description: 'Not authenticated',
      statusCode: StatusCodes.UNAUTHORIZED,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Forbidden - Only the DM can kick players',
      statusCode: StatusCodes.FORBIDDEN,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string().optional() }),
      description: 'Player is not in this campaign',
      statusCode: StatusCodes.NOT_FOUND,
    },
    {
      schema: z.object({ error: z.string(), msg: z.string() }),
      description: 'Internal server error',
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    },
  ]),
});

campaignRouter.get('/all', requireAuth, getAllCampaigns);
campaignRouter.get('/archive', requireAuth, getArchivedCampaigns);
campaignRouter.get('/:id/players', requireAuth, getCampaignPlayers);
campaignRouter.get('/:id', requireAuth, getCampaignById);
campaignRouter.post('/join', requireAuth, joinCampaign);
campaignRouter.post('/', requireAuth, upload.single('image'), createCampaign);
campaignRouter.patch('/:id', requireAuth, upload.single('image'), updateCampaign);
campaignRouter.patch('/:id/archive', requireAuth, patchCampaignArchiveStatus);
campaignRouter.delete('/:id', requireAuth, deleteCampaign);
campaignRouter.delete('/:id/leave', requireAuth, leaveCampaign);
campaignRouter.delete('/:id/players/:playerId', requireAuth, kickPlayer);
