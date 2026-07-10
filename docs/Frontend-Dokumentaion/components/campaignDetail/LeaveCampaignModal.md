# LeaveCampaignModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Bestätigungsmodal, mit dem ein Spieler eine Kampagne verlassen kann. Weist deutlich darauf hin, dass der eigene Charakter dabei dauerhaft gelöscht wird. Beim Bestätigen wird die Mutation `leaveCampaign` ausgeführt, anschließend werden die Kampagnen-Caches invalidiert und der Benutzer zum Dashboard navigiert.

## Dateipfad
`src/components/campaignDetail/LeaveCampaignModal.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (in `CampaignDetailTab` und `PlayerCampaignDetailTab`, ausgelöst über einen "Kampagne verlassen"-Button).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| opened | boolean | Ob das Modal geöffnet ist |
| onClose | () => void | Callback zum Schließen des Modals |
| campaignId | number | ID der zu verlassenden Kampagne |
| campaignTitle | string | Titel der Kampagne (für die Anzeige im Bestätigungstext) |

## Verwendete Imports
- React: keine expliziten Hooks
- Mantine: Text, Group
- Sonstige: @tanstack/react-query (useMutation, useQueryClient), react-router (useNavigate)

## Verwendete Endpoints/APIs
campaigns.ts: leaveCampaign

## Verwendete eigene Komponenten
- [StyledModal](../global/styledModal/StyledModal.md)
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Text, Group
