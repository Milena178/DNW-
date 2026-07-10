# CharacterDetailModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt Detailinformationen zu einem ausgewählten Charakter in einem Modal an, u.a. Avatar, Rasse-, Level- und (falls vorhanden) Beruf-Badge sowie den zugehörigen Spieler. Zusätzlich enthält das Modal einen Beschreibungsbereich ("Über diesen Charakter"), der derzeit nur Platzhaltertext (Lorem Ipsum) anzeigt. Ist kein Charakter übergeben (`character === null`), wird nichts gerendert. Wird u.a. in `CampaignDetailTab` und `PlayerCampaignDetailTab` in Kombination mit `CharacterCard` verwendet.

## Dateipfad
`src/components/character/CharacterDetailModal.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (in der Kampagnendetailansicht, geöffnet nach Klick auf eine `CharacterCard`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| character | `CharacterWithPlayerType \| null` | Der anzuzeigende Charakter; bei `null` wird nichts gerendert. |
| opened | `boolean` | Steuert, ob das Modal geöffnet ist. |
| onClose | `() => void` | Callback zum Schließen des Modals. |

## Verwendete Imports
- React: keine Hooks verwendet.
- Mantine: Avatar, Badge, Divider, Group, Stack, Text
- Sonstige: `mapOccupationEnumToGerman`, `mapRaceEnumToGerman`, `CharacterWithPlayerType` aus `@shared/index`

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [StyledModal](../global/styledModal/StyledModal.md)

## Verwendete Mantine-Komponenten
Avatar, Badge, Divider, Group, Stack, Text
