# ProtectedRoute

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Routen-Wächter-Komponente, die den Session-Status des eingeloggten Benutzers prüft. Während des Ladens wird ein zentrierter Loader angezeigt, ohne gültige Session wird zur Login-Seite umgeleitet, andernfalls wird die verschachtelte Route über `Outlet` gerendert.

## Dateipfad
`src/components/auth/ProtectedRoute.tsx`

## Routing
Keine eigene Route im Sinne eines Seiteninhalts. Wird als Wrapper-/Layout-Route im Routing-Setup verwendet, um geschützte Routen abzusichern.

## Props
Keine Props.

## Verwendete Imports
- React: keine expliziten Hooks
- Mantine: Center, Loader
- Sonstige: react-router (Navigate, Outlet)

## Verwendete Endpoints/APIs
authClient.ts: useSession

## Verwendete eigene Komponenten
Keine.

## Verwendete Mantine-Komponenten
Center, Loader
