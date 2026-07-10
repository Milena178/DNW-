# EditCampaignModal

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Modal zum Bearbeiten von Titel, Beschreibung und Bild einer bestehenden Kampagne. Nutzt ein Mantine-Formular mit Validierung, lädt bei Öffnen die aktuellen Kampagnendaten in das Formular und speichert Änderungen über die Mutation `updateCampaign`. Nach erfolgreichem Speichern werden die zugehörigen React-Query-Caches invalidiert und eine Notification angezeigt.

## Dateipfad
`src/components/campaign/EditCampaignModal.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (im `CampaignDetailTab`, ausgelöst über den Bearbeiten-Button für DMs).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaign | CampaignSelectType | Die zu bearbeitende Kampagne |
| opened | boolean | Ob das Modal geöffnet ist |
| onClose | () => void | Callback zum Schließen des Modals |

## Verwendete Imports
- React: useEffect, useState
- Mantine: Stack, TextInput, Textarea, Text, Center, Group, FileButton, Box, ActionIcon, Image, useForm (@mantine/form), notifications (@mantine/notifications)
- Sonstige: @tanstack/react-query (useMutation, useQueryClient), @phosphor-icons/react (Check, ImageSquareIcon, ScrollIcon, X), @shared/db/schema/campaigns (CampaignSelectType, UpdateCampaignPayload)

## Verwendete Endpoints/APIs
campaigns.ts: updateCampaign

## Verwendete eigene Komponenten
- [StyledCard](../global/styledCard/StyledCard.md)
- [StyledModal](../global/styledModal/StyledModal.md)
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Stack, TextInput, Textarea, Text, Center, Group, FileButton, Box, ActionIcon, Image
