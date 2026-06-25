import { characterInventory } from '@shared/db/schema/characterInventory';
import { db } from '../db';
import { selectInventoryItemById, selectItemStack } from '../db/queries/inventoryQueries';
import { eq } from 'drizzle-orm';

export const moveOrUpdateItem = async (
  id: number,
  characterId: number,
  amountToMove: number | undefined,
  targetIsActive: boolean | undefined
) => {
  return await db.transaction(async tx => {
    const currentItem = await selectInventoryItemById(id, characterId, tx);
    if (!currentItem) throw new Error('ITEM_NOT_FOUND');

    const currentQuantity = currentItem.quantity ?? 1;
    const moveAmount = amountToMove ?? currentQuantity;

    if (moveAmount > currentQuantity) throw new Error('INVALID_AMOUNT');

    if (targetIsActive !== undefined && targetIsActive !== currentItem.isActive) {
      const existingTargetStack = await selectItemStack(
        characterId,
        currentItem.materialId,
        currentItem.baseItemId,
        targetIsActive,
        tx
      );

      if (existingTargetStack) {
        const updatedTarget = await tx
          .update(characterInventory)
          .set({ quantity: (existingTargetStack.quantity ?? 1) + moveAmount })
          .where(eq(characterInventory.id, existingTargetStack.id))
          .returning();

        if (moveAmount === currentQuantity) {
          await tx.delete(characterInventory).where(eq(characterInventory.id, id));
        } else {
          await tx
            .update(characterInventory)
            .set({ quantity: currentQuantity - moveAmount })
            .where(eq(characterInventory.id, id));
        }
        return { action: 'merged', item: updatedTarget[0] };
      }
    }

    if (moveAmount < currentQuantity) {
      await tx
        .update(characterInventory)
        .set({ quantity: currentQuantity - moveAmount })
        .where(eq(characterInventory.id, id));

      // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
      const { id: oldId, createdAt, updatedAt, ...restOfItem } = currentItem;
      const newItem = await tx
        .insert(characterInventory)
        .values({
          ...restOfItem,
          quantity: moveAmount,
          isActive: targetIsActive !== undefined ? targetIsActive : currentItem.isActive,
        })
        .returning();
      return { action: 'split', item: newItem[0] };
    } else {
      const result = await tx
        .update(characterInventory)
        .set({ isActive: targetIsActive })
        .where(eq(characterInventory.id, id))
        .returning();
      return { action: 'updated', item: result[0] };
    }
  });
};
