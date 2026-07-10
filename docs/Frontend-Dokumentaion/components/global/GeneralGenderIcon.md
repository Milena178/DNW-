# GeneralGenderIcon

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Rendert je nach übergebenem Geschlecht (`male`, `female`, `agender`, `divers`/`non-binary`) das passende Geschlechts-Icon aus der Phosphor-Icon-Bibliothek in goldener Farbe.

## Dateipfad
`src/components/global/GeneralGenderIcon.tsx`

## Routing
Keine eigene Route. Wird als globales UI-Element in mehreren Komponenten verwendet, die Geschlechtsangaben anzeigen (z.B. `GeneralTabTemp`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| gender | `SexEnumType` | Das anzuzeigende Geschlecht |

## Verwendete Imports
- React: keine Hooks
- Mantine: keine
- Sonstige: @phosphor-icons/react (GenderFemaleIcon, GenderIntersexIcon, GenderMaleIcon, GenderNonbinaryIcon), `@shared/index` (SexEnumType)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Keine.
