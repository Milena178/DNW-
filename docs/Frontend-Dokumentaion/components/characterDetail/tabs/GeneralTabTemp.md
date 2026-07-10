# GeneralTabTemp

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt die allgemeinen Stammdaten eines Charakters an: Name, Rasse, Level, Alter, relatives Alter, Geburtsdatum, Größe, Beruf, Religion und Familienstatus über wiederverwendbare `DataField`-Kacheln. Zusätzlich werden die gesprochenen Sprachen als Badges sowie ein (aktuell mit Platzhaltertext befüllter) Backstory-Bereich mit Bearbeiten-Button dargestellt.

## Dateipfad
`src/components/characterDetail/tabs/GeneralTabTemp.tsx`

## Routing
Keine eigene Route. Wird im Charakter-Detailbereich als Inhalt des Tabs "Allgemeines" in `GeneralOverviewTab` verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| character | `CharacterSelectType` | Vollständige Charakterdaten (Name, Rasse, Alter, Beruf, Religion, Sprachen usw.) |

## Verwendete Imports
- React: keine
- Mantine: Box, Text, Group, Badge, SimpleGrid, Title, Tooltip, Divider, ActionIcon, Paper
- Sonstige: @phosphor-icons/react (PencilSimpleIcon, TranslateIcon), @shared/index (Type CharacterSelectType)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [GeneralGenderIcon](../../global/GeneralGenderIcon.md)

## Verwendete Mantine-Komponenten
Box, Group, Title, Badge, SimpleGrid, Text, Divider, Tooltip, ActionIcon, Paper
