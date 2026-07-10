# LoginForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Formular zum Anmelden eines Benutzers mit Email und Passwort. Validiert die Eingaben clientseitig, ruft beim Absenden `signIn.email` auf und navigiert bei Erfolg zum Dashboard. Bei einem Fehler wird eine Fehlermeldung als Alert angezeigt.

## Dateipfad
`src/components/auth/LoginForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (vermutlich auf der Login-Seite).

## Props
Keine Props.

## Verwendete Imports
- React: useState
- Mantine: TextInput, PasswordInput, Stack, Alert, useForm (@mantine/form)
- Sonstige: react-router (useNavigate), @phosphor-icons/react (EnvelopeIcon, LockIcon, WarningIcon)

## Verwendete Endpoints/APIs
authClient.ts: signIn

## Verwendete eigene Komponenten
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Stack, Alert, TextInput, PasswordInput
