# TalentsCharacterForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Platzhalterkomponente für den dritten Schritt der Charaktererstellung ("Talente"). Zeigt aktuell nur einen Titel, einen Trenner und den Hinweistext "Talents are not implemented" an, da die Talente-Funktionalität laut Code-Kommentar (`TODO: implement talents`) noch nicht umgesetzt ist. Über einen Pfeil-Button kann trotzdem über `nextFunc` zum nächsten Schritt weitergeschaltet werden.

## Dateipfad
`src/components/characterCreate/talentsData/TalentsCharacterForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente im Charaktererstellungs-Formular verwendet (Schritt "Talente" in `pages/character/create/CharacterCreatePage.tsx`, dort als Inhalt eines `Stepper.Step`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| nextFunc | `() => void` | Callback zum Weiterschalten zum nächsten Formularschritt. |

## Verwendete Imports
- React: keine Hooks verwendet.
- Mantine: ActionIcon, Divider, Stack, Text, Title
- Sonstige: `ArrowRightIcon` aus `@phosphor-icons/react`

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [StyledCard](../../global/styledCard/StyledCard.md)

## Verwendete Mantine-Komponenten
ActionIcon, Divider, Stack, Text, Title
