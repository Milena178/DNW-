# JoinCampaignModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Modal, über das ein Nutzer einer Kampagne per Einladungscode beitreten kann. Enthält ein Texteingabefeld für den Code, sendet den Beitritt per Mutation an die API und navigiert bei Erfolg zur Kampagnen-Übersichtsseite; bei Fehlern wird eine Fehlermeldung angezeigt.

## Dateipfad
`src/components/dashboard/JoinCampaignModal.tsx`

## Routing
Keine eigene Route. Wird als Modal im Dashboard-Bereich verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| opened | `boolean` | Steuert die Sichtbarkeit des Modals |
| onClose | `() => void` | Callback zum Schließen des Modals |

## Verwendete Imports
- React: useState
- Mantine: Text, Loader, Alert, TextInput
- Sonstige: react-router (useNavigate), @tanstack/react-query (useMutation, useQueryClient), @phosphor-icons/react (InfoIcon)

## Verwendete Endpoints/APIs
campaigns.ts: joinCampaignByCode

## Verwendete eigene Komponenten
- [Button](../global/button/Button.md)
- [StyledModal](../global/styledModal/StyledModal.md)

## Verwendete Mantine-Komponenten
Text, Loader, Alert, TextInput
