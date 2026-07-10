# CharacterDetailPage

**Typ:** Seite

## Beschreibung
Zeigt die Detailansicht eines Charakters im DM-Modus (`mode='dm'`) an. Die Charakter-ID wird aus dem URL-Parameter `characterId` gelesen und an die `CharacterDetailView`-Komponente übergeben, welche die eigentliche Darstellung übernimmt.

## Dateipfad
`src/pages/character/[id]/CharacterDetailPage.tsx`

## Routing
- **URL-Pfad:** `/character/detail/:characterId`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: keine
- Sonstige: react-router (useParams)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [CharacterDetailView](../../../components/characterDetail/CharacterDetailView.md)

## Verwendete Mantine-Komponenten
Keine.
