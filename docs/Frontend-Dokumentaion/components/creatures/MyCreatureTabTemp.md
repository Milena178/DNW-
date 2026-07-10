# MyCreatureTabTemp

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt die Übersicht einer eigenen Kreatur (Begleiter/Vertraute) mit Name, Bild, schwebenden Statuswerten (Geschwindigkeit, Rang, Bedrohung) und Ressourcen-Leisten (Leben, Mana, Fokus, Zorn) an. Über Pfeil-Buttons kann zwischen mehreren Kreaturen (aus Dummy-Daten) navigiert werden. Zusätzlich enthält die Komponente Tabs für "Allgemeines", "Fähigkeiten", "Talente" und "Inventar".

## Dateipfad
`src/components/creatures/MyCreatureTabTemp.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (Tab-Inhalt im Bereich "Meine Kreaturen").

## Props
Keine Props.

## Verwendete Imports
- React: useState
- Mantine: ActionIcon, Container, Divider, Image, Tabs, Text, Title, Tooltip
- Sonstige: @phosphor-icons/react (ArrowRight, BookmarkSimple, CaretLeft, CaretRight, ChartBar)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (verwendet lokale Dummy-Daten aus `creatureDummyData.ts`).

## Verwendete eigene Komponenten
- [CharacterAbilitiesTable](../characterDetail/CharacterAttributesTable.md)
- [StyledCard](../global/styledCard/StyledCard.md)
- [StyledDivider](../global/styledDivider/StyledDivider.md)
- [BasicStatPopover](../global/statsPopover/BasicStatPopover.md)
- [GeneralTabTemp](tabs/GeneralTabTemp.md)

## Verwendete Mantine-Komponenten
ActionIcon, Container, Divider, Image, Tabs, Tabs.List, Tabs.Tab, Tabs.Panel, Text, Title, Tooltip
