# CharacterAbilitiesTable

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt die Fähigkeiten (Attribute) eines Charakters in einer hierarchischen Tabelle mit Haupt- und Unterfähigkeiten an. Für jede Fähigkeit können über Popover-Eingaben Anfangswert, Steigerung und temporäre Werte bearbeitet werden, wobei die Gesamtsumme automatisch berechnet wird. Optional bietet die Komponente eine Suchleiste zum Filtern der Fähigkeiten sowie Buttons zum Hinzufügen/Entfernen von Extrapunkten (z. B. während der Charaktererstellung).

## Dateipfad
`src/components/characterDetail/CharacterAttributesTable.tsx`

## Routing
Keine eigene Route. Wird im Charakter-Detailbereich (Tab "Fähigkeiten" in `GeneralOverviewTab`) verwendet und kommt auch bei der Charaktererstellung mit den `extraButtons`-Props zum Einsatz.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| data | `AbilitiesType` (optional) | Array der Fähigkeiten mit Werten (`start`, `increase`, `temporary`) und optionalen Unterfähigkeiten |
| showSearchbar | `boolean` (optional) | Zeigt eine Suchleiste zum Filtern der Fähigkeiten an |
| extraButtons | Objekt (optional) mit `removeFunc`, `addFunc`, `mainExtraPoints`, `subExtraPoints` | Ermöglicht das Hinzufügen/Entfernen von Extrapunkten pro Fähigkeit und zeigt diese als Badge an |

## Verwendete Imports
- React: useState, useMemo, useEffect, type ReactNode
- Mantine: Card, Table, Text, TextInput, Badge, Group, ActionIcon, Title, Box, Flex
- Sonstige: @phosphor-icons/react (LightbulbFilamentIcon, MagnifyingGlass, MinusCircleIcon, PlusCircleIcon), @shared/index (mapMainAbilitiesToGerman, mapSubAbilitiesToGerman)

## Verwendete Endpoints/APIs
characterAbilities.ts: updateCharacterAbility

## Verwendete eigene Komponenten
- [GeneralPopover](../global/statsPopover/GeneralPopover.md)

## Verwendete Mantine-Komponenten
Card, Table, Table.Thead, Table.Tr, Table.Th, Table.Tbody, Table.Td, Text, TextInput, Badge, Group, ActionIcon, Title, Box, Flex
