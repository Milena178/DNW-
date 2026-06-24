import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import {
  getCharacterAbilitiesByCharacterId,
  updateCharacterAbility,
} from './characterAbilityHandler';

export const characterAbilityRouter = Router();
export const characterAbilityRegistry = new OpenAPIRegistry();

characterAbilityRouter.get('/:id', getCharacterAbilitiesByCharacterId);
characterAbilityRouter.patch('/:id', updateCharacterAbility);
