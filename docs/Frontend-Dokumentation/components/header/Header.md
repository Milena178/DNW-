# Header

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Kopfbereich der Anwendung mit Logo, Navigationslinks ("Regelwerk", "Deine Kampagnen") sowie einem Benutzerbereich rechts. Zeigt während des Ladens der Session ein Skeleton, bei bestehender Session Nutzername, Avatar und ein Dropdown-Menü (Profil, Charaktere, archivierte Kampagnen, Einstellungen, Abmelden) und ohne Session einen "Anmelden"-Button.

## Dateipfad
`src/components/header/Header.tsx`

## Routing
Keine eigene Route. Wird im Kopfbereich der App verwendet (globales Layout-Element).

## Props
Keine Props.

## Verwendete Imports
- React: keine Hooks
- Mantine: Avatar, Text, Menu, Image, UnstyledButton, Group, Skeleton
- Sonstige: react-router (useNavigate, Link)

## Verwendete Endpoints/APIs
authClient.ts: authClient.useSession, authClient.signOut

## Verwendete eigene Komponenten
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Avatar, Text, Menu, Menu.Target, Menu.Dropdown, Menu.Item, Image, UnstyledButton, Group, Skeleton
