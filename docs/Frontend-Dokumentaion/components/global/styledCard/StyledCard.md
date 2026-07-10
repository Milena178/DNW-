# StyledCard

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Wrapper um Mantines `Card`-Komponente mit eigenem CSS-Modul-Styling. Unterstützt eine `variant`-Prop (`normal` oder `simple`), über die zusätzliche CSS-Klassen angewendet werden, und leitet alle übrigen Mantine-`Card`-Props durch.

## Dateipfad
`src/components/global/styledCard/StyledCard.tsx`

## Routing
Keine eigene Route. Wird als globales UI-Element (Karten-Container) in vielen Seiten und Komponenten verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| variant | `'normal' \| 'simple'` (optional, Default `'normal'`) | Steuert das visuelle Erscheinungsbild der Karte |
| className | `string` (optional) | Zusätzliche CSS-Klasse |
| ...props | `MantineCardProps` | Alle weiteren Props der Mantine-`Card`-Komponente werden durchgereicht |

## Verwendete Imports
- React: keine Hooks
- Mantine: Card (inkl. `CardProps`-Typ)
- Sonstige: keine

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Card
