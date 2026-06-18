import { and, eq } from 'drizzle-orm';
import { db } from '..';
import {
  characterInventory,
  CharacterInventoryInsertType,
  CharacterInventoryUpdateType,
} from '@shared/db/schema/characterInventory';

export const selectInventoryByCharacterId = async (characterId: number) => {
  const result = await db.query.characterInventory.findMany({
    where: eq(characterInventory.characterId, characterId),
    with: {
      material: true,
    },
  });
  return result;
};

export const insertInventoryItem = async (item: CharacterInventoryInsertType) => {
  const result = await db.insert(characterInventory).values(item).returning();
  return result[0];
};

export const updateInventoryItemById = async (
  id: number,
  characterId: number,
  itemData: CharacterInventoryUpdateType
) => {
  const result = await db
    .update(characterInventory)
    .set(itemData)
    .where(
      and(eq(characterInventory.id, id), eq(characterInventory.characterId, characterId))
    )
    .returning();

  return result.length !== 1 ? null : result[0];
};

export const deleteInventoryItemById = async (id: number, characterId: number) => {
  const deleted = await db
    .delete(characterInventory)
    .where(
      and(eq(characterInventory.id, id), eq(characterInventory.characterId, characterId))
    )
    .returning();

  return deleted;
};
