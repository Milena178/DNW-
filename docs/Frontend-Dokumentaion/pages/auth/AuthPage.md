# AuthPage

**Typ:** Seite

## Beschreibung
Zeigt ein Modal zum Einloggen oder Registrieren an. Über einen Toggle kann zwischen "login" und "register" gewechselt werden; im Login-Modus wird das `LoginForm` angezeigt, im Register-Modus werden (statische) Felder für Email und Passwort gerendert. Ist bereits eine Session vorhanden, wird automatisch zu `/dashboard` weitergeleitet; beim Schließen des Modals erfolgt eine Weiterleitung zur Startseite.

## Dateipfad
`src/pages/auth/AuthPage.tsx`

## Routing
- **URL-Pfad:** `/login`
- **Zugriff:** Öffentlich
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: useEffect
- Mantine: Anchor, Group, PasswordInput, Stack, TextInput (aus `@mantine/core`), useToggle, useDisclosure (aus `@mantine/hooks`)
- Sonstige: react-router (useNavigate)

## Verwendete Endpoints/APIs
- authClient.ts: useSession

## Verwendete eigene Komponenten
- [LoginForm](../../components/auth/LoginForm.md)
- [StyledModal](../../components/global/styledModal/StyledModal.md)

## Verwendete Mantine-Komponenten
Anchor, Group, PasswordInput, Stack, TextInput
