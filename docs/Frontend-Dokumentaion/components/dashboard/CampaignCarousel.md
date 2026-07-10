# CampaignCarousel

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Stellt eine Liste/ein Raster von Kampagnen-Karten dar, jeweils mit Bild, Titel und Aktionsbuttons zum Öffnen der Kampagne oder Öffnen des Verwaltungs-Modals. Beim Klick auf "Öffnen" wird zur Kampagnen-Detailseite navigiert, beim Klick auf "Verwalten" öffnet sich das `CampaignManageModal` für die ausgewählte Kampagne.

## Dateipfad
`src/components/dashboard/CampaignCarousel.tsx`

## Routing
Keine eigene Route. Wird im Dashboard-Bereich zur Anzeige der Kampagnen des Nutzers verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaigns | `CampaignSelectType[]` | Liste der anzuzeigenden Kampagnen |
| isDM | `boolean` (optional, Default `false`) | Gibt an, ob der Nutzer für diese Kampagnen DM ist (steuert Optionen im Manage-Modal) |
| onArchive | `(id: number) => void` (optional) | Callback zum Archivieren einer Kampagne |
| onDelete | `(id: number) => void` (optional) | Callback zum Löschen einer Kampagne |

## Verwendete Imports
- React: useState
- Mantine: Text, Stack, Image
- Sonstige: react-router (useNavigate), @mantine/hooks (useDisclosure), `@shared/db/schema/campaigns` (CampaignSelectType)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [CampaignManageModal](CampaignManageModal.md)
- [StyledDivider](../global/styledDivider/StyledDivider.md)
- [Button](../global/button/Button.md)
- [StyledCard](../global/styledCard/StyledCard.md)

## Verwendete Mantine-Komponenten
Text, Stack, Image
