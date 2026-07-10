# ArmorTable

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt Rüstungsgegenstände eines Charakters in einer Tabelle an. Im aktiven Modus werden alle definierten Rüstungsslots (z. B. Helm, Brustplatte, Armschienen) angezeigt, wobei leere Slots als "- Frei -" markiert werden; im inaktiven Modus wird eine einfache Liste angezeigt. Über einen Info-Button lässt sich ein Detail-Modal (`ItemInfoModal`) mit Attributen des jeweiligen Items öffnen. Aktuell verwendet die Komponente Dummy-Daten statt echter API-Daten.

## Dateipfad
`src/components/characterDetail/tabs/inventory/ArmorTable.tsx`

## Routing
Keine eigene Route. Wird im Charakter-Detailbereich (Inventar-Tab, Unterreiter "Rüstung") verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| isActive | `boolean` | Ob das aktive (angelegte) oder inaktive Inventar angezeigt werden soll |
| searchQuery | `string` (optional, Default `''`) | Suchbegriff zum Filtern nach Name oder Rüstungsslot |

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
