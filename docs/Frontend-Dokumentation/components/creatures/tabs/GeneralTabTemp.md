# GeneralTabTemp

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt den "Allgemeines"-Tab-Inhalt einer Kreatur an: Name mit Geschlechts-Icon und Bedrohungs-Badge, ein Raster mit Profildaten (Spezies, Archetyp, Lebensraum, Temperament, Nahrung, Größe, Alter, Herkunft), gesprochene Sprachen als Badges sowie einen Notiztext.

## Dateipfad
`src/components/creatures/tabs/GeneralTabTemp.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente innerhalb von `MyCreatureTabTemp` als Tab-Panel verwendet.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| creature | `CreatureType` | Das anzuzeigende Kreatur-Objekt mit Profil-, Stats- und Namensdaten |

## Verwendete Imports
- React: keine Hooks
- Mantine: Badge, Box, Divider, Group, Paper, SimpleGrid, Text, Title
- Sonstige: @phosphor-icons/react (TranslateIcon)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [GeneralGenderIcon](../../global/GeneralGenderIcon.md)

## Verwendete Mantine-Komponenten
Badge, Box, Divider, Group, Paper, SimpleGrid, Text, Title
