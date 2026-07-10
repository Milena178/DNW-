# Button

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Wiederverwendbarer, individuell gestylter Button auf Basis von Mantines `UnstyledButton` mit eigenem CSS (`Button.css`) und dekorativen Ecken-Elementen. Unterstützt verschiedene Varianten (`outline`, `filled`, `blue`), Lade- und Deaktivierungszustände.

## Dateipfad
`src/components/global/button/Button.tsx`

## Routing
Keine eigene Route. Wird als globales UI-Element in zahlreichen Seiten und Komponenten der Anwendung verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| children | `React.ReactNode` | Inhalt des Buttons |
| onClick | `() => void` (optional) | Klick-Handler |
| variant | `'outline' \| 'filled' \| 'blue'` (optional, Default `'outline'`) | Optische Variante des Buttons |
| type | `'submit' \| 'button'` (optional, Default `'button'`) | HTML-Button-Typ |
| loading | `boolean` (optional, Default `false`) | Zeigt Ladezustand an und deaktiviert den Button |
| disabled | `boolean` (optional, Default `false`) | Deaktiviert den Button |

## Verwendete Imports
- React: React (als Namespace für `React.ReactNode`)
- Mantine: UnstyledButton
- Sonstige: keine

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
UnstyledButton
