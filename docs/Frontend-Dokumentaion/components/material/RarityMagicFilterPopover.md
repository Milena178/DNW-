# RarityMagicFilterPopover

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Popover-Komponente zum Filtern von Materialien/Items nach Magie-Status (alle, magisch, nicht magisch) über ein `SegmentedControl` sowie nach Seltenheitsstufen über Checkboxen. Zeigt die Anzahl aktiver Filter als Indikator an und bietet einen Button zum Zurücksetzen der Filter sowie einen optionalen Slot für zusätzliche Filter.

## Dateipfad
`src/components/material/RarityMagicFilterPopover.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente in `MaterialTabTemp` (und potenziell weiteren Item-/Material-Listen) verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| selectedRarities | `RarityEnumType[]` | Aktuell ausgewählte Seltenheitsstufen |
| onRaritiesChange | `(values: RarityEnumType[]) => void` | Callback bei Änderung der ausgewählten Seltenheiten |
| magicFilter | `MagicFilter` | Aktueller Magie-Filterwert |
| onMagicFilterChange | `(value: MagicFilter) => void` | Callback bei Änderung des Magie-Filters |
| onReset | `() => void` | Callback zum Zurücksetzen aller Filter |
| activeFilterCount | `number` | Anzahl aktiver Filter (für den Indikator) |
| extraFilters | `ReactNode` (optional) | Zusätzlicher Inhalt für weitere Filter |

## Verwendete Imports
- React: keine Hooks (nur Typ `ReactNode`)
- Mantine: ActionIcon, Button, Checkbox, Divider, Indicator, Popover, SegmentedControl, Stack, Text, Tooltip
- Sonstige: @phosphor-icons/react (FunnelSimple), `@shared/index` (mapRarityEnumToGerman, rarityEnumSchema, RarityEnumType)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
ActionIcon, Button, Checkbox, Checkbox.Group, Divider, Indicator, Popover, Popover.Target, Popover.Dropdown, SegmentedControl, Stack, Text, Tooltip
