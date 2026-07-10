# GeneralCharacterForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Rahmenkomponente für den ersten Schritt der Charaktererstellung. Zeigt eine Karte mit dem Titel "Allgemeine Informationen", einem Trenner und dem eigentlichen Formular `GeneralForm`, an das die `nextFunc`-Prop zum Weiterschalten des Erstellungsprozesses durchgereicht wird.

## Dateipfad
`src/components/characterCreate/generalData/GeneralCharacterForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente im Charaktererstellungs-Formular verwendet (Schritt "Allgemein" in `pages/character/create/CharacterCreatePage.tsx`, dort als Inhalt eines `Stepper.Step`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| nextFunc | `() => void` | Callback zum Weiterschalten zum nächsten Formularschritt; wird an `GeneralForm` weitergereicht. |

## Verwendete Imports
- React: keine Hooks verwendet.
- Mantine: Stack, Title
- Sonstige: keine.

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [GeneralForm](./GeneralForm.md)
- [StyledCard](../../global/styledCard/StyledCard.md)
- [StyledDivider](../../global/styledDivider/StyledDivider.md)

## Verwendete Mantine-Komponenten
Stack, Title
