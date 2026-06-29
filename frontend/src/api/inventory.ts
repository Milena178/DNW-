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

    if (!response.ok) {
      const err = await response.json().catch(() => null);
      throw new Error(err?.error || 'Fehler beim Laden des Inventars');
    }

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

export async function updateInventoryItemStatus(
  inventoryId: number,
  characterId: number,
  isActive: boolean,
  amount: number
) {
  const response = await fetch(
    buildUrl(`/inventory/${inventoryId}/character/${characterId}`),
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ isActive, amount }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Fehler beim Aktualisieren des Items');
  }
  return response.json();
}

export async function deleteInventoryItem(
  inventoryId: number,
  characterId: number,
  amount: number
) {
  const response = await fetch(
    buildUrl(`/inventory/${inventoryId}/character/${characterId}?amount=${amount}`),
    {
      method: 'DELETE',
      credentials: 'include',
    }
  );

  if (!response.ok) {
    const err = await response.json().catch(() => null);
    throw new Error(err?.error || 'Fehler beim Löschen des Items');
  }
  return true;
}
