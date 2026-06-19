import { AnyInventoryItemType } from '../requests/inventory/inventory';

//eventuell dann nochmal anpassen (die Kategorien, die beim aktiven Inventar nicht in den Platz zählen)
const EQUIPPED_CATEGORIES = ['weapon', 'armor', 'clothing', 'jewelry'];

export const calculateInventorySpace = (inventory: AnyInventoryItemType[]) => {
  let inactiveUsed = 0;
  let inactiveTotal = 100; // jeder Charakter hat am Anfang 100 Platz

  let activeUsed = 0;
  let activeTotal = 0;

  inventory.forEach(item => {
    const itemSpace = Number(item.inventorySpace) || 0;
    const quantity = item.quantity || 1;

    if (itemSpace < 0) {
      const spaceGained = Math.abs(itemSpace) * quantity;

      if (item.isActive) {
        activeTotal += spaceGained;
      } else {
        inactiveTotal += spaceGained;
      }
    } else if (itemSpace > 0) {
      const spaceUsed = itemSpace * quantity;

      if (item.isActive) {
        if (!EQUIPPED_CATEGORIES.includes(item.category)) {
          activeUsed += spaceUsed;
        }
      } else {
        inactiveUsed += spaceUsed;
      }
    }
  });
  return {
    active: { used: activeUsed, total: activeTotal },
    inactive: { used: inactiveUsed, total: inactiveTotal },
  };
};

export const canMoveItemToState = (
  inventory: AnyInventoryItemType[],
  inventoryIdToMove: number,
  targetIsActive: boolean
): { allowed: boolean; reason?: string } => {
  const itemToMove = inventory.find(item => item.inventoryId === inventoryIdToMove);

  if (!itemToMove) {
    return { allowed: false, reason: 'Item nicht im Inventar gefunden.' };
  }
  const simulatedInventory = inventory.map(item => {
    if (item.inventoryId === inventoryIdToMove) {
      return { ...item, isActive: targetIsActive };
    }
    return item;
  });

  const spaceAfterMove = calculateInventorySpace(simulatedInventory);

  const targetSpace = targetIsActive ? spaceAfterMove.active : spaceAfterMove.inactive;

  if (targetSpace.used > targetSpace.total) {
    return {
      allowed: false,
      reason: `Nicht genug Platz.`,
    };
  }

  return { allowed: true };
};
