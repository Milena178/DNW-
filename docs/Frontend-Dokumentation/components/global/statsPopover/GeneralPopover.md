# GeneralPopover

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Generische Popover-Komponente zur Anzeige und Bearbeitung eines numerischen Werts. Zeigt den aktuellen Wert als klickbaren Text an, öffnet ein Popover mit Zahlen-Input und Plus-/Minus-Buttons und ruft bei Bestätigung den `onChange`-Callback mit dem neuen Wert auf. Im Gegensatz zu `BasicStatPopover` erfolgt hier kein direkter API-Aufruf.

## Dateipfad
`src/components/global/statsPopover/GeneralPopover.tsx`

## Routing
Keine eigene Route. Wird als globales UI-Element zur Bearbeitung numerischer Werte verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| currentValue | `number` | Der aktuell anzuzeigende Wert |
| onChange | `(newValue: number) => void` | Callback, der mit dem neuen Wert aufgerufen wird |

## Verwendete Imports
- React: useState
- Mantine: Text, ActionIcon, Group, NumberInput, Popover
- Sonstige: @phosphor-icons/react (MinusCircleIcon, PlusCircleIcon)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Text, ActionIcon, Group, NumberInput, Popover, Popover.Target, Popover.Dropdown
