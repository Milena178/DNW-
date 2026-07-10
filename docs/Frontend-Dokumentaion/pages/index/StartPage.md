# StartPage

**Typ:** Seite

## Beschreibung
Öffentliche Startseite der Anwendung mit Werbetext und zwei Grafiken. Der Haupt-Button navigiert je nach vorhandener Session entweder zum Dashboard ("Deine Kampagnen") oder zur Login-Seite ("Jetzt Einloggen & Starten").

## Dateipfad
`src/pages/index/StartPage.tsx`

## Routing
- **URL-Pfad:** `/` (index-Route)
- **Zugriff:** Öffentlich
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Text, Title, Image
- Sonstige: react-router (useNavigate)

## Verwendete Endpoints/APIs
- authClient.ts: authClient.useSession

## Verwendete eigene Komponenten
- [Button](../../components/global/button/Button.md)

## Verwendete Mantine-Komponenten
Text, Title, Image
