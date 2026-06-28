import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { Router } from 'express';
import { requireAuth } from '../../middlewares/requireAuth';
import {
  addInventoryItem,
  deleteInventoryItem,
  getInventoryByCharacter,
  updateInventoryItem,
} from './inventoryHandler';
import { requireCharacterOwnership } from '../../middlewares/requireCharacterOwnership';

export const inventoryRouter = Router();
export const inventoryRegistry = new OpenAPIRegistry();

inventoryRouter.get(
  '/character/:characterId',
  requireAuth,
  requireCharacterOwnership,
  getInventoryByCharacter
);
inventoryRouter.post('/', requireAuth, requireCharacterOwnership, addInventoryItem);
inventoryRouter.patch(
  '/:id/character/:characterId',
  requireAuth,
  requireCharacterOwnership,
  updateInventoryItem
);
inventoryRouter.delete(
  '/:id/character/:characterId',
  requireAuth,
  requireCharacterOwnership,
  deleteInventoryItem
);
