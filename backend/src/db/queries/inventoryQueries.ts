import { and, eq, isNull } from 'drizzle-orm';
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
      //baseItem: true
    },
  });
  return result;
};

export const selectInventoryItemById = async (
  id: number,
  characterId: number,
  tx: any = db
) => {
  const result = await tx.query.characterInventory.findFirst({
    where: and(
      eq(characterInventory.id, id),
      eq(characterInventory.characterId, characterId)
    ),
  });
  return result;
};

export const selectItemStack = async (
  characterId: number,
  materialId: number | null | undefined,
  baseItemId: number | null | undefined,
  isActive: boolean,
  tx: any = db
) => {
  return await tx.query.characterInventory.findFirst({
    where: and(
      eq(characterInventory.characterId, characterId),
      eq(characterInventory.isActive, isActive),
      materialId
        ? eq(characterInventory.materialId, materialId)
        : isNull(characterInventory.materialId),
      baseItemId
        ? eq(characterInventory.baseItemId, baseItemId)
        : isNull(characterInventory.baseItemId)
    ),
  });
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
