# GeneralForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Enthält das eigentliche Eingabeformular für die allgemeinen Charakterdaten (Name, Rasse, Geschlecht, Größe, Alter, Familienstand, Religion, Handwerk/Beruf, Sprachen). Nutzt den geteilten Formularkontext `CharacterCreateFormContext` und aktualisiert Werte teils debounced (`useDebouncedCallback`). Beim Klick auf den Weiter-Button wird das Formular validiert und die allgemeinen Daten zusätzlich serverseitig über `validateGeneralCharacterData` geprüft; bei Erfolg wird `nextFunc` aufgerufen, andernfalls ein Formularfehler gesetzt und angezeigt.

## Dateipfad
`src/components/characterCreate/generalData/GeneralForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente im Charaktererstellungs-Formular verwendet, gerendert von `GeneralCharacterForm` im Schritt "Allgemein".

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| nextFunc | `() => void` | Callback zum Weiterschalten zum nächsten Formularschritt nach erfolgreicher Validierung. |

## Verwendete Imports
- React: keine expliziten React-Hooks (nur `useCharacterCreateFormContext` und `useDebouncedCallback`).
- Mantine: ActionIcon, Group, NumberInput, Radio, Select, TextInput, Text, MultiSelect
- Sonstige: `ArrowRightIcon`, `BriefcaseIcon`, `ChurchIcon`, `GlobeIcon`, `HeartIcon`, `PencilRulerIcon`, `RulerIcon`, `TranslateIcon`, `UserIcon` aus `@phosphor-icons/react`; `useDebouncedCallback` aus `@mantine/hooks`; Enum-Label-Listen (`languageEnumLabels`, `occupationEnumLabels`, `raceEnumLabels`, `religionEnumLabels`, `sexEnumLabels`) aus `src/utils/enumHelper`

## Verwendete Endpoints/APIs
`characterCreation.ts`: `validateGeneralCharacterData`

## Verwendete eigene Komponenten
Keine (die Komponente `CharacterImageDropzone` ist im Code auskommentiert und wird nicht aktiv gerendert).

## Verwendete Mantine-Komponenten
Text, TextInput, Select, Radio (Radio.Group), NumberInput, MultiSelect, ActionIcon, Group
