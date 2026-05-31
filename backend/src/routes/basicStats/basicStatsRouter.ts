import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import {
  putAngerStats,
  putFocusStats,
  putHealthStats,
  putManaStats,
} from './basicStatsHandler';
import { requireAuth } from '../../middlewares/requireAuth';

export const basicStatsRouter = Router();
export const basicStatsRegistry = new OpenAPIRegistry();

basicStatsRouter.put('/health', requireAuth, putHealthStats);
basicStatsRouter.put('/mana', requireAuth, putManaStats);
basicStatsRouter.put('/focus', requireAuth, putFocusStats);
basicStatsRouter.put('/anger', requireAuth, putAngerStats);
