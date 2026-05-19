import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import {
  getAbilitiesForCharacter,
  validateGeneralCharacterData,
} from './characterCreationHandler';

export const characterCreateRouter = Router();
export const characterCreateRegistry = new OpenAPIRegistry();

characterCreateRouter.post('/abilities', getAbilitiesForCharacter);
characterCreateRouter.post('/validate/general-data', validateGeneralCharacterData);
