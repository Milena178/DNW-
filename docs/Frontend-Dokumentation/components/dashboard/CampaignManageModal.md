# CampaignManageModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Modal zur Verwaltung einer einzelnen Kampagne. Zeigt je nach Kontext (DM oder Mitspieler, archiviert oder nicht) Aktionen wie Archivieren, Wiederherstellen, Löschen oder Verlassen der Kampagne an, jeweils mit einem zusätzlichen Bestätigungsschritt vor der eigentlichen Aktion.

## Dateipfad
`src/components/dashboard/CampaignManageModal.tsx`

## Routing
Keine eigene Route. Wird als Modal innerhalb von `CampaignCarousel` verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| opened | `boolean` | Steuert die Sichtbarkeit des Modals |
| onClose | `() => void` | Callback zum Schließen des Modals |
| campaign | `CampaignSelectType \| null` | Die anzuzeigende/zu verwaltende Kampagne |
| isDM | `boolean` | Ob der aktuelle Nutzer DM der Kampagne ist |
| onArchive | `(id: number) => void` (optional) | Callback zum Archivieren |
| onDelete | `(id: number) => void` (optional) | Callback zum Löschen |
| onRestore | `(id: number) => void` (optional) | Callback zum Wiederherstellen |
| onLeave | `(id: number) => void` (optional) | Callback zum Verlassen der Kampagne |

## Verwendete Imports
- React: useState
- Mantine: Stack, Text, Image
- Sonstige: `@shared/db/schema/campaigns` (CampaignSelectType)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (Aktionen werden über übergebene Callback-Props ausgelöst).

## Verwendete eigene Komponenten
- [StyledModal](../global/styledModal/StyledModal.md)
- [Button](../global/button/Button.md)
- [StyledDivider](../global/styledDivider/StyledDivider.md)

## Verwendete Mantine-Komponenten
Stack, Text, Image
