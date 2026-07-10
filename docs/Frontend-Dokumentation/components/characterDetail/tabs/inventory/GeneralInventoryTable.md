# GeneralInventoryTable

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt allgemeine Inventar-Items (Materialien) eines Charakters in einer Tabelle an, mit Name, Materialart, Magie-Status, Seltenheit, Menge und benötigtem Platz. Ermöglicht das Ausrüsten/Ablegen (Verschieben zwischen aktivem und inaktivem Inventar) sowie das Wegwerfen von Items über echte API-Aufrufe, inklusive Validierung (`canMoveItemToState`) und Erfolgs-/Fehler-Benachrichtigungen. Über einen Info-Button öffnet sich ein Detail-Modal (`ItemInfoModal`).

## Dateipfad
`src/components/characterDetail/tabs/inventory/GeneralInventoryTable.tsx`

## Routing
Keine eigene Route. Wird im Charakter-Detailbereich (Inventar-Tab, Unterreiter "Allgemein") verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| isActive | `boolean` | Ob das aktive oder inaktive Inventar angezeigt wird |
| searchQuery | `string` (optional, Default `''`) | Suchbegriff zum Filtern nach Name oder Kategorie |
| inventoryData | `AnyInventoryItemType[]` | Anzuzeigende (bereits nach Kategorie/Status gefilterte) Inventar-Items |
| fullInventory | `AnyInventoryItemType[]` | Vollständiges Materialinventar zur Validierung beim Verschieben von Items |
| characterId | `number` | ID des Charakters |
| onInventoryChanged | `() => void` | Callback, der nach erfolgreicher Änderung (Verschieben/Löschen) aufgerufen wird, um das Inventar neu zu laden |

## Verwendete Imports
- React: useMemo, useState
- Mantine: Card, Table, ActionIcon, Badge, Text
- Sonstige: @phosphor-icons/react (Check, Info, X), @mantine/notifications (notifications), @shared/index (canMoveItemToState, mapMaterialTypeEnumToGerman, mapRarityEnumToColor, mapRarityEnumToGerman, Typen AnyInventoryItemType, RarityEnumType)

## Verwendete Endpoints/APIs
inventory.ts: deleteInventoryItem, updateInventoryItemStatus

## Verwendete eigene Komponenten
- [ItemInfoModal](./ItemInfoModal.md)

## Verwendete Mantine-Komponenten
Card, Table, Table.Thead, Table.Tr, Table.Th, Table.Tbody, Table.Td, ActionIcon, Badge, Text
