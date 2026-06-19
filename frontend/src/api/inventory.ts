import { inventoryResponseSchema, type AnyInventoryItemType } from '@shared/index';
import { buildUrl } from './helper';

export async function fetchInventoryByCharacterId(
  characterId: number
): Promise<AnyInventoryItemType[] | null> {
  try {
    const response = await fetch(buildUrl(`/inventory/character/${characterId}`), {
      method: 'GET',
      credentials: 'include',
    });

    const data = await response.json();

    const parsedData = inventoryResponseSchema.safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}
