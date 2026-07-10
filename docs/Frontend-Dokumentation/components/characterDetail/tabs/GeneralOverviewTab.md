# GeneralOverviewTab

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zentrale Übersichtsansicht eines Charakters: zeigt links ein Portraitbild mit schwebenden Statuskarten (Level, Sozialer Status, Abenteurerrang) sowie die Basiswerte (Gesundheit, Mana, Fokus, Wut) über `BasicStatPopover`. Rechts werden über ein Tabs-Element die Unterbereiche Allgemeines, Fähigkeiten, Talente, Inventar und Handwerke dargestellt, wobei jeweils die entsprechende Tab-Komponente gerendert wird.

## Dateipfad
`src/components/characterDetail/tabs/GeneralOverviewTab.tsx`

## Routing
Keine eigene Route. Wird von `CharacterDetailView` als Hauptinhalt der Charakter-Detailansicht gerendert.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| character | `CharacterWithBasicStatsType` | Charakterdaten inklusive Basiswerten (`basicStats`) |
| abilities | `AbilitiesType` | Fähigkeiten-Daten des Charakters für die Fähigkeiten-Tabelle |

## Verwendete Imports
- React: keine
- Mantine: Text, Container, Divider, Image, Tooltip, Tabs, Title
- Sonstige: @phosphor-icons/react (ShieldChevronIcon, StarIcon, UsersThreeIcon)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (Typ `CharacterWithBasicStatsType` wird aus `character.ts` importiert, aber keine Funktion aufgerufen).

## Verwendete eigene Komponenten
- [CharacterAbilitiesTable](../CharacterAttributesTable.md)
- [GeneralTabTemp](./GeneralTabTemp.md)
- [CraftTabTemp](./CraftTabTemp.md)
- [InventoryTabTemp](./inventory/InventoryTabTemp.md)
- [TalentsTabTemp](./TalentsTabTemp.md)
- [StyledCard](../../global/styledCard/StyledCard.md)
- [BasicStatPopover](../../global/statsPopover/BasicStatPopover.md)
- [StyledDivider](../../global/styledDivider/StyledDivider.md)

## Verwendete Mantine-Komponenten
Container, Image, Tooltip, Text, Divider, Tabs, Tabs.List, Tabs.Tab, Tabs.Panel, Title
