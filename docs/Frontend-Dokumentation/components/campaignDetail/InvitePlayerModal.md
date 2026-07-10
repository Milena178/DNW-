# InvitePlayerModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Modal, das den Kampagnen-Code anzeigt, mit dem Spieler der Kampagne beitreten können. Der Code kann per Klick über einen Copy-Button in die Zwischenablage kopiert werden, inklusive visuellem Feedback ("Kopiert!").

## Dateipfad
`src/components/campaignDetail/InvitePlayerModal.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (ausgelöst über den "Spieler einladen"-Button im `CampaignDetailTab`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| opened | boolean | Ob das Modal geöffnet ist |
| onClose | () => void | Callback zum Schließen des Modals |
| campaignId | number | ID der Kampagne, deren Code angezeigt wird |

## Verwendete Imports
- React: keine expliziten Hooks
- Mantine: Text, Group, CopyButton, Tooltip, ActionIcon
- Sonstige: @phosphor-icons/react (CopyIcon, CheckIcon)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [StyledModal](../global/styledModal/StyledModal.md)

## Verwendete Mantine-Komponenten
Text, Group, CopyButton, Tooltip, ActionIcon
