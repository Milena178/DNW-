# AddCharacterCard

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt eine Karte mit gestricheltem Rahmen und dem Text "Charakter hinzufügen" an, die als klickbarer Platzhalter für das Hinzufügen eines neuen Charakters dient. Die gesamte Karte ist als `UnstyledButton` umgesetzt und ruft beim Klick die übergebene `onClick`-Funktion auf. Aktuell wird die Komponente im restlichen Quellcode nirgends importiert.

## Dateipfad
`src/components/character/AddCharacterCard.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (laut Ordner `character` für die Darstellung von Charakter-Karten vorgesehen, z.B. um einen neuen Charakter zu einer Kampagne hinzuzufügen).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| onClick | `() => void` | Callback, der beim Klick auf die Karte ausgeführt wird. |

## Verwendete Imports
- React: keine Hooks verwendet.
- Mantine: Card, Text, UnstyledButton
- Sonstige: keine.

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Card, Text, UnstyledButton
