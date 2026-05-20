import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import {
  getAbilitiesForCharacter,
  validateGeneralCharacterData,
} from './characterCreationHandler';

export const characterCreateRouter = Router();
export const characterCreateRegistry = new OpenAPIRegistry();

characterCreateRouter.get('/abilities', getAbilitiesForCharacter);
characterCreateRouter.post('/validate/general-data', validateGeneralCharacterData);
