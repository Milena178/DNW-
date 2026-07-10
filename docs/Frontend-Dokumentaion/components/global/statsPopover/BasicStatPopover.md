# BasicStatPopover

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt einen Basis-Stat (Leben, Mana, Fokus oder Zorn) eines Charakters als Fortschrittsbalken mit aktuellem/maximalem Wert an. Über ein Popover mit Zahlen-Input und Plus-/Minus-Buttons kann der Wert erhöht oder verringert werden, wobei die Änderung per Mutation an die API gesendet wird.

## Dateipfad
`src/components/global/statsPopover/BasicStatPopover.tsx`

## Routing
Keine eigene Route. Wird als globales UI-Element zur Anzeige von Charakter-/Kreatur-Ressourcen verwendet (z.B. in `MyCreatureTabTemp`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| totalValue | `number` (optional) | Maximalwert des Stats, steuert Anzeige des Fortschrittsbalkens |
| initialValue | `number` (optional) | Anfänglicher aktueller Wert |
| characterId | `number` (optional) | ID des Charakters, dessen Stat aktualisiert wird |
| label | `string` (optional) | (deklariert, im Rendering ungenutzt) |
| currentValue | `number` (optional) | (deklariert, im Rendering ungenutzt) |
| statType | `'health' \| 'mana' \| 'focus' \| 'anger'` (optional) | Art des Stats, bestimmt Label und API-Aufruf |

## Verwendete Imports
- React: useState
- Mantine: Text, ActionIcon, Group, NumberInput, Popover, Progress, Stack
- Sonstige: @phosphor-icons/react (MinusCircleIcon, PlusCircleIcon), @tanstack/react-query (QueryClient, useMutation), react-router (useParams)

## Verwendete Endpoints/APIs
basicStats.ts: updateBasicStats

Zusätzlich wird `useSession` aus `authClient.ts` verwendet, um den aktuellen Nutzer zu ermitteln.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Text, ActionIcon, Group, NumberInput, Popover, Popover.Target, Popover.Dropdown, Progress, Stack
