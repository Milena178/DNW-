# InventoryTabTemp

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Hauptkomponente des Inventar-Tabs eines Charakters. Lädt das gesamte Inventar per API, bietet einen Umschalter zwischen aktivem und inaktivem Inventar, zeigt den verbrauchten/verfügbaren Inventarplatz an und stellt über Tabs die Kategorien Allgemein, Kleidung, Rüstung, Waffen und Schmuck (Platzhalter) dar. Enthält zudem eine Suchleiste, deren Wert an die jeweiligen Kategorie-Tabellen weitergereicht wird.

## Dateipfad
`src/components/characterDetail/tabs/inventory/InventoryTabTemp.tsx`

## Routing
Keine eigene Route. Wird im Charakter-Detailbereich als Inhalt des Tabs "Inventar" in `GeneralOverviewTab` verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| characterId | `number` | ID des Charakters, dessen Inventar geladen wird |

## Verwendete Imports
- React: useCallback, useEffect, useMemo, useState
- Mantine: SegmentedControl, Tabs, Group, Text, Stack, Box, TextInput, Title, Center, Loader
- Sonstige: @phosphor-icons/react (Cube, TShirt, Shield, Sword, Diamond, MagnifyingGlass), @shared/index (calculateInventorySpace, Typ AnyInventoryItemType)

## Verwendete Endpoints/APIs
inventory.ts: fetchInventoryByCharacterId

## Verwendete eigene Komponenten
- [GeneralInventoryTable](./GeneralInventoryTable.md)
- [ClothingTable](./ClothingTable.md)
- [ArmorTable](./ArmorTable.md)
- [WeaponTable](./WeaponTable.md)

## Verwendete Mantine-Komponenten
SegmentedControl, Tabs, Tabs.List, Tabs.Tab, Tabs.Panel, Group, Text, Stack, Box, TextInput, Title, Center, Loader
