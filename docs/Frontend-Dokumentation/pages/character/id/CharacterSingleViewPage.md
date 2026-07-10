# CharacterSingleViewPage

**Typ:** Seite

## Beschreibung
Zeigt die Detailansicht eines Charakters aus Sicht eines Spielers (`mode='player'`) an. Solange die Session lädt, wird ein Loader gezeigt; ist der Nutzer nicht eingeloggt, erscheint ein Hinweistext. Andernfalls wird die `CharacterDetailView`-Komponente mit der Kampagnen-ID (aus dem URL-Parameter `id`) und der Spieler-ID des eingeloggten Nutzers gerendert.

## Dateipfad
`src/pages/character/[id]/CharacterSingleViewPage.tsx`

## Routing
- **URL-Pfad:** `/character/:id`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Container, Loader
- Sonstige: react-router (useParams)

## Verwendete Endpoints/APIs
- authClient.ts: useSession

## Verwendete eigene Komponenten
- [CharacterDetailView](../../../components/characterDetail/CharacterDetailView.md)

## Verwendete Mantine-Komponenten
Container, Loader
