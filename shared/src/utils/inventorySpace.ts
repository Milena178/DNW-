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
  targetIsActive: boolean,
  amountToMove: number
): { allowed: boolean; reason?: string } => {
  const itemIndex = inventory.findIndex(item => item.inventoryId === inventoryIdToMove);

  if (itemIndex === -1) {
    return { allowed: false, reason: 'Item nicht im Inventar gefunden.' };
  }

  const originalItem = inventory[itemIndex];
  const simulatedInventory = [...inventory];

  if (amountToMove >= (originalItem.quantity || 1)) {
    simulatedInventory[itemIndex] = { ...originalItem, isActive: targetIsActive };
  } else {
    simulatedInventory[itemIndex] = {
      ...originalItem,
      quantity: (originalItem.quantity || 1) - amountToMove,
    };
    simulatedInventory.push({
      ...originalItem,
      quantity: amountToMove,
      isActive: targetIsActive,
    });
  }

  const spaceAfterMove = calculateInventorySpace(simulatedInventory);
  const targetSpace = targetIsActive ? spaceAfterMove.active : spaceAfterMove.inactive;

  if (targetSpace.used > targetSpace.total) {
    return {
      allowed: false,
      reason: `Nicht genug Platz. Benötigt wird mehr Platz als die verfügbaren ${targetSpace.total} Einheiten.`,
    };
  }

  return { allowed: true };
};
