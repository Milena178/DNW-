# CharacterCard

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Stellt einen einzelnen Charakter als klickbare Karte dar, mit Avatar, Name, Level- und Rasse-Badge sowie einer Anzeige des zugehörigen Spielers. Ist kein Spieler zugewiesen, wird stattdessen ein Button "Charakter einem Spieler zuweisen" angezeigt. Beim Klick auf die Karte wird die übergebene `onClick`-Funktion mit dem Charakter aufgerufen. Wird u.a. in `CampaignDetailTab` und `PlayerCampaignDetailTab` zur Anzeige der Charaktere einer Kampagne verwendet.

## Dateipfad
`src/components/character/CharacterCard.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (in der Kampagnendetailansicht, z.B. `components/campaignDetail/CampaignDetailTab.tsx` und `components/campaignDetail/PlayerCampaignDetailTab.tsx`, zur Darstellung der Charakterliste).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| character | `CharacterWithPlayerType` | Der darzustellende Charakter inkl. Spielerinformationen. |
| onClick | `(character: CharacterWithPlayerType) => void` | Callback, der beim Klick auf die Karte mit dem Charakter aufgerufen wird. |

## Verwendete Imports
- React: keine Hooks verwendet.
- Mantine: Avatar, Badge, Button, Divider, Group, Stack, Text, UnstyledButton
- Sonstige: `mapRaceEnumToGerman`, `CharacterWithPlayerType` aus `@shared/index`

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [StyledCard](../global/styledCard/StyledCard.md)

## Verwendete Mantine-Komponenten
Avatar, Badge, Button, Divider, Group, Stack, Text, UnstyledButton
