import { Router } from 'express';
import {
  getAllCharacter,
  getAllCharactersByPlayer,
  getAllCharactersInCampaign,
  getCharacterById,
} from './character.handler';

export const characterRouter = Router();

characterRouter.get('/all', getAllCharacter);
characterRouter.get('/:id', getCharacterById);
characterRouter.get('/campaign/:campaignId', getAllCharactersInCampaign);
characterRouter.get('/player/:player', getAllCharactersByPlayer);
