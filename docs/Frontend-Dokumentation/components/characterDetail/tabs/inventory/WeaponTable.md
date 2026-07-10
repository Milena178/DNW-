# WeaponTable

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt Waffen, Schilde, Munition und Zubehör eines Charakters in einer Tabelle an, mit Kampfwert, Effekten (als Badges), Reichweite, Menge und Seltenheit. Über einen Info-Button öffnet sich ein Detail-Modal (`ItemInfoModal`) mit weiteren Attributen und Effektbeschreibungen. Aktuell verwendet die Komponente Dummy-Daten statt echter API-Daten.

## Dateipfad
`src/components/characterDetail/tabs/inventory/WeaponTable.tsx`

## Routing
Keine eigene Route. Wird im Charakter-Detailbereich (Inventar-Tab, Unterreiter "Waffen") verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| isActive | `boolean` | Ob das aktive (angelegte) oder inaktive Inventar angezeigt werden soll |
| searchQuery | `string` (optional, Default `''`) | Suchbegriff zum Filtern nach Name oder Waffentyp |

## Verwendete Imports
- React: useState
- Mantine: Card, Table, ActionIcon, Badge, Text, Group
- Sonstige: @phosphor-icons/react (Info)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (Daten sind aktuell hartcodierte Dummy-Daten).

## Verwendete eigene Komponenten
- [ItemInfoModal](./ItemInfoModal.md)

## Verwendete Mantine-Komponenten
Card, Table, Table.Thead, Table.Tr, Table.Th, Table.Tbody, Table.Td, ActionIcon, Badge, Text, Group
