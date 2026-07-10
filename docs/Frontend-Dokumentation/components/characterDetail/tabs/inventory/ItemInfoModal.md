# ItemInfoModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Modal-Dialog, der Detailinformationen zu einem Inventar-Item anzeigt: Itemtyp, Seltenheit, eine Liste von Attributen (Label/Wert), sowie optional eine Beschreibung. Bei Items mit einer Menge größer 1 kann über ein Zahlenfeld eine Anzahl ausgewählt werden. Je nach übergebenen Callback-Funktionen (`onEquip`, `onUnequip`, `onDrop`) werden entsprechende Aktions-Buttons ("Ausrüsten"/"Ablegen"/"Wegwerfen") angezeigt.

## Dateipfad
`src/components/characterDetail/tabs/inventory/ItemInfoModal.tsx`

## Routing
Keine eigene Route. Wird von den Inventar-Tabellen (`ArmorTable`, `ClothingTable`, `GeneralInventoryTable`, `WeaponTable`) im Inventar-Tab des Charakter-Detailbereichs verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| opened | `boolean` | Ob das Modal geöffnet ist |
| onClose | `() => void` | Callback zum Schließen des Modals |
| itemData | `ModalDataType \| null` | Anzuzeigende Item-Daten (Name, Typ, Seltenheit, Attribute, Beschreibung, Menge) |
| isActive | `boolean` (optional) | Ob das Item aktuell aktiv (ausgerüstet) ist, bestimmt ob "Ausrüsten" oder "Ablegen" angezeigt wird |
| onEquip | `(id: number, amount: number) => void` (optional) | Callback zum Ausrüsten des Items |
| onUnequip | `(id: number, amount: number) => void` (optional) | Callback zum Ablegen des Items |
| onDrop | `(id: number, amount: number) => void` (optional) | Callback zum Wegwerfen des Items |

## Verwendete Imports
- React: useEffect, useState, type ReactNode
- Mantine: Text, Group, Badge, Stack, Divider, ScrollArea, NumberInput
- Sonstige: keine

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [StyledModal](../../../global/styledModal/StyledModal.md)
- [Button](../../../global/button/Button.md)

## Verwendete Mantine-Komponenten
Text, Group, Badge, Stack, Divider, ScrollArea.Autosize, NumberInput
