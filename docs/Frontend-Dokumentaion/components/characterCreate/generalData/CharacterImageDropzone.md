# CharacterImageDropzone

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt eine rein visuelle Dropzone-Fläche zum Hochladen eines Charakterbilds an, bestehend aus einem Icon, einem Titel "Character Image" und einem Hinweistext "Drop or click to upload". Die Komponente hat keine Props und enthält aktuell keine Upload- oder Drag&Drop-Logik. Im Code von `GeneralForm.tsx` ist der Einsatz der Komponente derzeit auskommentiert.

## Dateipfad
`src/components/characterCreate/generalData/CharacterImageDropzone.tsx`

## Routing
Keine eigene Route. Als Unterkomponente für das Charaktererstellungs-Formular vorgesehen (Bereich "Allgemeine Informationen"), aktuell jedoch in `GeneralForm.tsx` auskommentiert und nicht aktiv gerendert.

## Props
Keine Props.

## Verwendete Imports
- React: keine Hooks verwendet.
- Mantine: Box, Center, Paper, rem, Stack, Title
- Sonstige: `ImageSquareIcon` aus `@phosphor-icons/react`

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Paper, Center, Stack, Title, Box
