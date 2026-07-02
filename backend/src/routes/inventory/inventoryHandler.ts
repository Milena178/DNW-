import type { Response, Request } from 'express';
import { StatusCodes } from 'http-status-codes';
import {
  deleteInventoryItemById,
  insertInventoryItem,
  selectInventoryByCharacterId,
  selectInventoryItemById,
  updateInventoryItemById,
} from '../../db/queries/inventoryQueries';
import {
  AnyInventoryItemType,
  canMoveItemToState,
  characterInventoryInsertSchema,
  characterInventoryUpdateSchema,
} from '@shared/index';
import { moveOrUpdateItem } from '../../services/inventoryService';

const formatInventoryData = (inventoryFromDb: any[]) => {
  return inventoryFromDb
    .map(entry => {
      if (entry.material) {
        return {
          inventoryId: entry.id,
          category: 'material',
          quantity: entry.quantity ?? 1,
          isActive: entry.isActive ?? false,
          ...entry.material,
        };
      }
      // TODO für baseItem noch das gleiche
      return null;
    })
    .filter(Boolean) as AnyInventoryItemType[];
};

export const getInventoryByCharacter = async (req: Request, res: Response) => {
  try {
    const characterId = Number(req.params.characterId);
    if (isNaN(characterId)) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid character ID' });
      return;
    }

    const inventory = await selectInventoryByCharacterId(characterId);
    const formattedInventory = formatInventoryData(inventory);

    res.json(formattedInventory);
  } catch (err) {
    req.log.error('Error fetching inventory: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const addInventoryItem = async (req: Request, res: Response) => {
  try {
    const body = characterInventoryInsertSchema.parse(req.body);
    const result = await insertInventoryItem(body);
    res.status(StatusCodes.CREATED).json(result);
  } catch (err) {
    req.log.error('Error adding inventory item: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const updateInventoryItem = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const characterId = Number(req.params.characterId);

    const rawAmount = req.body.amount;
    const amountToMove = rawAmount !== undefined ? Number(rawAmount) : undefined;

    if (amountToMove !== undefined && (isNaN(amountToMove) || amountToMove <= 0)) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid amount provided' });
      return;
    }
    const body = characterInventoryUpdateSchema.parse(req.body);

    if (body.isActive !== undefined) {
      const currentInventoryDb = await selectInventoryByCharacterId(characterId);
      const formattedInventory = formatInventoryData(currentInventoryDb);

      const itemToMove = formattedInventory.find(item => item.inventoryId === id);

      if (itemToMove && itemToMove.isActive !== body.isActive) {
        const quantityToSimulate = amountToMove ?? itemToMove.quantity ?? 1;

        const validation = canMoveItemToState(
          formattedInventory,
          id,
          body.isActive,
          quantityToSimulate
        );

        if (!validation.allowed) {
          res.status(StatusCodes.BAD_REQUEST).json({ error: validation.reason });
          return;
        }
      }
    }

    const result = await moveOrUpdateItem(id, characterId, amountToMove, body.isActive);
    res.json(result);
  } catch (err: any) {
    if (err.message === 'ITEM_NOT_FOUND') {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Inventory item not found' });
      return;
    }
    if (err.message === 'INVALID_AMOUNT') {
      res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: 'Amount exceeds current quantity' });
      return;
    }
    req.log.error('Error updating inventory item: ' + err.message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const deleteInventoryItem = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const characterId = Number(req.params.characterId);

    const rawAmount = req.query.amount;
    const amountToDelete = rawAmount !== undefined ? Number(rawAmount) : undefined;

    if (amountToDelete !== undefined && (isNaN(amountToDelete) || amountToDelete <= 0)) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid amount provided' });
      return;
    }

    const currentItem = await selectInventoryItemById(id, characterId);
    if (!currentItem) {
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: 'Inventory item not found or unauthorized' });
      return;
    }

    const currentQuantity = currentItem.quantity ?? 1;

    if (amountToDelete !== undefined && amountToDelete > currentQuantity) {
      res.status(StatusCodes.BAD_REQUEST).json({
        error: `Quantity (${amountToDelete}) greater than item amount: (${currentQuantity}).`,
      });
      return;
    }

    if (amountToDelete && amountToDelete < currentQuantity) {
      await updateInventoryItemById(id, characterId, {
        quantity: currentQuantity - amountToDelete,
      });
      res.status(StatusCodes.NO_CONTENT).send();
      return;
    }

    const deleted = await deleteInventoryItemById(id, characterId);
    if (deleted.length === 0) {
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: 'Inventory item not found or unauthorized' });
      return;
    }

    res.status(StatusCodes.NO_CONTENT).send();
  } catch (err) {
    req.log.error('Error deleting inventory item: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};
