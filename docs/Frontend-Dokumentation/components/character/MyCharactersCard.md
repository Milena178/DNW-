# MyCharacterCard

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Stellt einen eigenen Charakter des angemeldeten Spielers als Karte dar, mit Bild (Fallback-Bild `hero-fallback.jpg`), Namen, Level-, Rasse- und Beruf-Badges sowie Alter und Geschlecht. Über einen Button am unteren Kartenrand kann zur Kampagne navigiert, in der der Charakter gespielt wird (`/campaign/:campaignId`). Wird in `MyCharactersPage` zur Anzeige der Liste eigener Charaktere verwendet.

## Dateipfad
`src/components/character/MyCharactersCard.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente auf der Seite `MyCharactersPage` (`src/pages/character/MyCharactersPage.tsx`) verwendet und navigiert per Klick zu `/campaign/:campaignId`.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| data | `MyCharacterResponseType` | Enthält den Charakter (`character`) mit Name, Level, Rasse, Beruf, Alter, Geschlecht sowie zugehöriger Kampagne. |

## Verwendete Imports
- React: keine Hooks verwendet.
- Mantine: Badge, Group, Stack, Text, Image, Box, Divider, Button
- Sonstige: `mapOccupationEnumToGerman`, `mapRaceEnumToGerman`, `mapSexEnumToGerman`, `MyCharacterResponseType` aus `@shared/index`; `ArrowRight` aus `@phosphor-icons/react`; `useNavigate` aus `react-router`

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (die Daten werden per Prop von der aufrufenden Seite übergeben).

## Verwendete eigene Komponenten
- [StyledCard](../global/styledCard/StyledCard.md)

## Verwendete Mantine-Komponenten
Badge, Group, Stack, Text, Image, Box, Divider, Button
