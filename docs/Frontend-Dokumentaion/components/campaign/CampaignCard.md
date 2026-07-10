# CampaignCard

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Rendert ein Grid aus Kampagnen-Karten mit Bild, Titel und Aktions-Buttons ("Öffnen" navigiert zur Kampagnendetailseite, "Verwalten" öffnet ein Verwaltungsmodal). Wird sowohl für aktive als auch archivierte Kampagnen genutzt, abhängig davon ob `isDM` gesetzt ist und welche Callback-Props (`onArchive`, `onDelete`, `onRestore`, `onLeave`) übergeben werden.

## Dateipfad
`src/components/campaign/CampaignCard.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (z. B. auf der Dashboard-Seite zur Anzeige der Kampagnenliste).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaigns | CampaignSelectType[] | Liste der anzuzeigenden Kampagnen |
| isDM | boolean (optional) | Ob der Benutzer Dungeon Master ist (Default: false) |
| onArchive | (id: number) => void (optional) | Callback zum Archivieren einer Kampagne |
| onDelete | (id: number) => void (optional) | Callback zum Löschen einer Kampagne |
| onRestore | (id: number) => void (optional) | Callback zum Wiederherstellen einer Kampagne |
| onLeave | (id: number) => void (optional) | Callback zum Verlassen einer Kampagne |

## Verwendete Imports
- React: useState
- Mantine: useDisclosure (@mantine/hooks), Stack, Image, Text
- Sonstige: react-router (useNavigate), @shared/db/schema/campaigns (CampaignSelectType)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [StyledCard](../global/styledCard/StyledCard.md)
- [StyledDivider](../global/styledDivider/StyledDivider.md)
- [Button](../global/button/Button.md)
- [CampaignManageModal](../dashboard/CampaignManageModal.md)

## Verwendete Mantine-Komponenten
Stack, Image, Text
