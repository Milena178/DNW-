import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import { requireAuth } from '../../middlewares/requireAuth';
import {
  addInventoryItem,
  deleteInventoryItem,
  getInventoryByCharacter,
  updateInventoryItem,
} from './inventoryHandler';

export const inventoryRouter = Router();
export const inventoryRegistry = new OpenAPIRegistry();

inventoryRouter.get('/character/:characterId', requireAuth, getInventoryByCharacter);
inventoryRouter.post('/', requireAuth, addInventoryItem);
inventoryRouter.patch('/:id/character/:characterId', requireAuth, updateInventoryItem);
inventoryRouter.delete('/:id/character/:characterId', requireAuth, deleteInventoryItem);
