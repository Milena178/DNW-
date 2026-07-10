# NpcOverviewTemp

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt ein Raster von NPC-Karten (aus lokalen Dummy-Daten) mit Bild, Name, Rasse und Beruf an. Ein Klick auf eine Karte öffnet ein Detail-Modal mit einem Beschreibungstext sowie Rasse und Beruf des ausgewählten NPCs. Die Komponente wird im Quellcode als `NpcOverview` exportiert.

## Dateipfad
`src/components/npc/NpcOverviewTemp.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente zur Anzeige der NPC-Übersicht verwendet.

## Props
Keine Props.

## Verwendete Imports
- React: useState
- Mantine: SimpleGrid, Text, Group, Badge, Box, Image, UnstyledButton
- Sonstige: @mantine/hooks (useDisclosure)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (verwendet lokale Dummy-Daten `DUMMY_NPCS`).

## Verwendete eigene Komponenten
- [StyledModal](../global/styledModal/StyledModal.md)
- [StyledCard](../global/styledCard/StyledCard.md)

## Verwendete Mantine-Komponenten
SimpleGrid, Text, Group, Badge, Box, Image, UnstyledButton
