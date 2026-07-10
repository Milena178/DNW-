# MainAbilitiesForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Ermöglicht das Zuweisen ausgewürfelter Werte per Drag & Drop zu den Hauptfähigkeiten des Charakters. Nicht zugewiesene Würfelwerte werden als ziehbare Chips angezeigt und können per Rechtsklick (Kontextmenü) über ein Modal neu gewürfelt werden, solange verfügbare Rerolls vorhanden sind. Für jede Fähigkeit kann zusätzlich per `Select` eine Fähigkeit ausgewählt werden; die Zuordnung von Würfelwert, Modifikator und Gesamtwert erfolgt über den Hook `useAbilitiesDnD`. Ein Pfeil-Button führt zum nächsten Formularschritt (`SubAbilitiesForm`).

## Dateipfad
`src/components/characterCreate/abilitiesData/MainAbilitiesForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente im Charaktererstellungs-Formular verwendet, gerendert von `AbilitiesCharacterForm` im Formularzustand `main`.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| changeFormState | `Dispatch<SetStateAction<'main' \| 'sub'>>` | Setzt den übergeordneten Formularzustand (Wechsel zu `SubAbilitiesForm`). |
| assignments | `AbilityAssignment[]` | Aktuelle Zuweisungen von Fähigkeit, Würfelwert-Index, Modifikator und Gesamtwert. |
| setAssignments | `Dispatch<SetStateAction<AbilityAssignment[]>>` | Setzt die Zuweisungen. |

## Verwendete Imports
- React: useState
- Mantine: ActionIcon, Button, Group, Modal, Paper, Select, Text, Tooltip
- Sonstige: `ArrowRightIcon` aus `@phosphor-icons/react`; `mapMainAbilitiesToGerman` aus `@shared/index`; Hook `useAbilitiesDnD` aus `src/hooks/useAbilitiesDnD`

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
ActionIcon, Button, Group, Modal, Paper, Select, Text, Tooltip
