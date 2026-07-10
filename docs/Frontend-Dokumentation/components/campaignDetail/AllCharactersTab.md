# AllCharactersTab

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt alle Charaktere einer Kampagne als Karten-Grid an (für den DM-Blick). Lädt die Charaktere per React Query, zeigt einen Ladeindikator bzw. eine Fehlermeldung an und stellt eine Leermeldung dar, falls keine Charaktere existieren. Ein Klick auf eine Charakterkarte löst `onCharacterClick` aus.

## Dateipfad
`src/components/campaignDetail/AllCharactersTab.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (im Tab "Alle Charaktere" der Kampagnennavigation, `CampaignNavigationTabs`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaignId | number | ID der Kampagne, deren Charaktere geladen werden |
| onCharacterClick | (character: CharacterWithPlayerType) => void | Callback beim Klick auf eine Charakterkarte |

## Verwendete Imports
- React: keine expliziten Hooks
- Mantine: Alert, Box, Center, Loader, SimpleGrid, Text, Title
- Sonstige: @tanstack/react-query (useQuery), @shared/index (CharacterWithPlayerType)

## Verwendete Endpoints/APIs
character.ts: fetchCharacterByCampaignId

## Verwendete eigene Komponenten
- [CharacterCard](../character/CharacterCard.md)
- [StyledDivider](../global/styledDivider/StyledDivider.md)

## Verwendete Mantine-Komponenten
Alert, Box, Center, Loader, SimpleGrid, Text, Title
