# ManagePlayersModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Modal für Dungeon Master zum Verwalten der Mitspieler einer Kampagne. Zeigt eine Liste aller Spieler (ohne DM) und ermöglicht das Entfernen einzelner Spieler nach einer Sicherheitsabfrage, wobei darauf hingewiesen wird, dass der verknüpfte Charakter unwiderruflich gelöscht wird. Nach dem Entfernen werden die zugehörigen React-Query-Caches invalidiert.

## Dateipfad
`src/components/campaignDetail/ManagePlayersModal.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (in `CampaignDetailTab`, ausgelöst über den "Spieler verwalten"-Button für DMs).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| opened | boolean | Ob das Modal geöffnet ist |
| onClose | () => void | Callback zum Schließen des Modals |
| campaignId | number | ID der Kampagne, deren Spieler verwaltet werden |

## Verwendete Imports
- React: useState
- Mantine: Text, Group, Stack, Avatar, ActionIcon, Loader, Paper
- Sonstige: @tanstack/react-query (useQuery, useMutation, useQueryClient), @phosphor-icons/react (Trash, Warning)

## Verwendete Endpoints/APIs
campaigns.ts: fetchPlayersByCampaignId, kickPlayerFromCampaign

## Verwendete eigene Komponenten
- [StyledModal](../global/styledModal/StyledModal.md)
- [StyledDivider](../global/styledDivider/StyledDivider.md)
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Text, Group, Stack, Avatar, ActionIcon, Loader, Paper
