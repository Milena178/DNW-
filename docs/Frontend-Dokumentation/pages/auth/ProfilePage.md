# ProfilePage

**Typ:** Seite

## Beschreibung
Zeigt das Profil des eingeloggten Nutzers an. Solange die Session lädt, wird ein Loader angezeigt; ist kein Nutzer eingeloggt, erscheint ein Hinweistext. Andernfalls werden Avatar-Konfiguration (`ProfileAvatarConfig`) und Profil-Einstellungen (`ProfileDataSettings`) in einer Karte dargestellt.

## Dateipfad
`src/pages/auth/ProfilePage.tsx`

## Routing
- **URL-Pfad:** `/profile`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Container, Divider, Loader, Text, Title
- Sonstige: keine

## Verwendete Endpoints/APIs
- authClient.ts: useSession

## Verwendete eigene Komponenten
- [StyledCard](../../components/global/styledCard/StyledCard.md)
- [ProfileAvatarConfig](../../components/auth/ProfileAvatarConfig.md)
- [ProfileDataSettings](../../components/auth/ProfileDataSettings.md)

## Verwendete Mantine-Komponenten
Container, Loader, Text, Title, Divider
