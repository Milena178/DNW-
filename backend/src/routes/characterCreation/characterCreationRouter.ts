import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import {
  createCharacter,
  getAbilitiesForCharacter,
  validateGeneralCharacterData,
} from './characterCreationHandler';
import { requireAuth } from '../../middlewares/requireAuth';

export const characterCreateRouter = Router();
export const characterCreateRegistry = new OpenAPIRegistry();

characterCreateRouter.get('/abilities', requireAuth, getAbilitiesForCharacter);
characterCreateRouter.post(
  '/validate/general-data',
  requireAuth,
  validateGeneralCharacterData
);
characterCreateRouter.post('/create', requireAuth, createCharacter);
