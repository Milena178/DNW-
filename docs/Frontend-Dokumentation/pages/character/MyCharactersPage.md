# MyCharactersPage

**Typ:** Seite

## Beschreibung
Zeigt alle eigenen Charaktere des eingeloggten Nutzers in einem Grid aus `MyCharacterCard`-Komponenten an. Während des Ladens wird ein Loader angezeigt, ist die Liste leer, erscheint ein Hinweistext. Aktuell werden alle Charaktere unter der Überschrift "Lebende Charaktere" angezeigt (Filterung nach Status ist laut Kommentar noch nicht final umgesetzt).

## Dateipfad
`src/pages/character/MyCharactersPage.tsx`

## Routing
- **URL-Pfad:** `/my-characters`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Box, Container, Grid, Group, Loader, Text, Title
- Sonstige: @tanstack/react-query (useQuery)

## Verwendete Endpoints/APIs
- character.ts: fetchMyCharacters

## Verwendete eigene Komponenten
- [MyCharacterCard (MyCharactersCard.tsx)](../../components/character/MyCharactersCard.md)
- [StyledDivider](../../components/global/styledDivider/StyledDivider.md)

## Verwendete Mantine-Komponenten
Container, Title, Box, Group, Loader, Text, Grid, Grid.Col
