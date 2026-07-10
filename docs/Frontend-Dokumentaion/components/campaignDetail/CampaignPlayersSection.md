# CampaignPlayersSection

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt die Mitspieler einer Kampagne als Karten mit Avatar, Rolle (Dungeon Master/Spieler) und Namen an. Standardmäßig werden maximal drei Spieler angezeigt, mit der Möglichkeit über einen Button alle Spieler ein-/auszuklappen. Über die Prop `actionButton` kann eine zusätzliche Aktion (z. B. Spieler einladen/verwalten oder Kampagne verlassen) im Header der Sektion eingebunden werden.

## Dateipfad
`src/components/campaignDetail/CampaignPlayersSection.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (in `CampaignDetailTab` und `PlayerCampaignDetailTab`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaignId | number | ID der Kampagne, deren Spieler geladen werden |
| actionButton | ReactNode (optional) | Zusätzliches Aktionselement, das im Header der Sektion angezeigt wird |

## Verwendete Imports
- React: useState, ReactNode
- Mantine: Avatar, Box, Button, Grid, Group, Loader, Stack, Text
- Sonstige: @tanstack/react-query (useQuery)

## Verwendete Endpoints/APIs
campaigns.ts: fetchPlayersByCampaignId

## Verwendete eigene Komponenten
- [StyledCard](../global/styledCard/StyledCard.md)
- [StyledDividerWithLabel (StyledDivider)](../global/styledDivider/StyledDivider.md)

## Verwendete Mantine-Komponenten
Avatar, Box, Button, Grid, Grid.Col, Group, Loader, Stack, Text
