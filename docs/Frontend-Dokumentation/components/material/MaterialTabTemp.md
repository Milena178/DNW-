# MaterialTabTemp

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt eine durchsuchbare, filter- und kategorisierbare Tabelle aller verfügbaren Materialien an. Materialien werden per Query von der API geladen, können über ein Suchfeld, einen Kategorie-Select sowie einen Seltenheits-/Magie-Filter-Popover eingeschränkt werden. Ein Klick auf das Info-Icon einer Zeile öffnet ein Detail-Modal (`ItemInfoModal`) mit den Materialangaben.

## Dateipfad
`src/components/material/MaterialTabTemp.tsx`

## Routing
Keine eigene Route. Wird als Tab-Inhalt zur Anzeige der Materialübersicht verwendet.

## Props
Keine Props.

## Verwendete Imports
- React: useMemo, useState
- Mantine: Box, Title, Text, Group, TextInput, ActionIcon, Select, Table, ScrollArea, Badge, Card, Tooltip, Loader, Alert, Center
- Sonstige: @phosphor-icons/react (MagnifyingGlass, Info), @tanstack/react-query (useQuery), `@shared/index` (mapMaterialTypeEnumToGerman, mapRarityEnumToColor, mapRarityEnumToGerman, MaterialSelectType, MaterialTypeEnumType)

## Verwendete Endpoints/APIs
material.ts: fetchAllMaterials

## Verwendete eigene Komponenten
- [RarityMagicFilterPopover](RarityMagicFilterPopover.md)
- [ItemInfoModal](../characterDetail/tabs/inventory/ItemInfoModal.md)

Zusätzlich wird der Hook `useRarityMagicFilter` aus `src/hooks/useRarityMagicFilter.ts` verwendet (kein Komponente).

## Verwendete Mantine-Komponenten
Box, Title, Text, Group, TextInput, ActionIcon, Select, Table, Table.Tr, Table.Td, Table.Thead, Table.Tbody, Table.Th, ScrollArea, Badge, Card, Tooltip, Loader, Alert, Center
