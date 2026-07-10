# ClothingTable

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt Kleidungsstücke eines Charakters in einer Tabelle an. Im aktiven Modus werden alle Körperteile (Kopf, Oberkörper, Hände, Beine, Füße) angezeigt, wobei nicht belegte Körperteile als "- Frei -" markiert werden; im inaktiven Modus wird eine einfache Liste angezeigt. Über einen Info-Button öffnet sich ein Detail-Modal (`ItemInfoModal`), das u. a. anzeigt, ob das Kleidungsstück einen Rüstungsslot blockiert. Aktuell verwendet die Komponente Dummy-Daten statt echter API-Daten.

## Dateipfad
`src/components/characterDetail/tabs/inventory/ClothingTable.tsx`

## Routing
Keine eigene Route. Wird im Charakter-Detailbereich (Inventar-Tab, Unterreiter "Kleidung") verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| isActive | `boolean` | Ob das aktive (angelegte) oder inaktive Inventar angezeigt werden soll |
| searchQuery | `string` (optional, Default `''`) | Suchbegriff zum Filtern nach Name, Körperteil oder Rüstungsbereich |

## Verwendete Imports
- React: useState
- Mantine: Card, Table, ActionIcon, Badge, Text
- Sonstige: @phosphor-icons/react (Info)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (Daten sind aktuell hartcodierte Dummy-Daten).

## Verwendete eigene Komponenten
- [ItemInfoModal](./ItemInfoModal.md)

## Verwendete Mantine-Komponenten
Card, Table, Table.Thead, Table.Tr, Table.Th, Table.Tbody, Table.Td, ActionIcon, Badge, Text
