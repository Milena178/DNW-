# CreateCampaignForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Formular zum Erstellen einer neuen Kampagne mit Titel, Beschreibung und optionalem Bild-Upload. Validiert die Eingaben, sendet die Daten über die Mutation `createCampaign` und navigiert bei Erfolg zur Detailseite der neu erstellten Kampagne.

## Dateipfad
`src/components/campaign/create/CreateCampaignForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (vermutlich auf einer "Kampagne erstellen"-Seite).

## Props
Keine Props.

## Verwendete Imports
- React: useEffect, useState
- Mantine: Stack, TextInput, Textarea, Text, Center, Group, FileButton, Box, ActionIcon, Image, useForm (@mantine/form)
- Sonstige: @tanstack/react-query (useMutation, useQueryClient), react-router (useNavigate), @phosphor-icons/react (ImageSquareIcon, ScrollIcon, X)

## Verwendete Endpoints/APIs
campaigns.ts: createCampaign

## Verwendete eigene Komponenten
- [StyledCard](../../global/styledCard/StyledCard.md)
- [StyledDividerWithLabel (StyledDivider)](../../global/styledDivider/StyledDivider.md)
- [Button](../../global/button/Button.md)

## Verwendete Mantine-Komponenten
Stack, TextInput, Textarea, Text, Center, Group, FileButton, Box, ActionIcon, Image
