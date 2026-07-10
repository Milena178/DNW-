# ProfileDataSettings

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt die Profildaten eines Benutzers an (Benutzername, E-Mail-Adresse, Passwort, Mitgliedsdatum) und erlaubt das inline Bearbeiten von Benutzername und Passwort. Speichervorgänge lösen `authClient.updateUser` bzw. `authClient.changePassword` aus und zeigen Erfolgs- oder Fehler-Notifications an.

## Dateipfad
`src/components/auth/ProfileDataSettings.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (z. B. im Profil-/Einstellungsbereich, zusammen mit `ProfileAvatarConfig`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| user | any | Benutzerobjekt mit `name`, `email`, `createdAt` |
| refetch | () => Promise<any> | Funktion zum erneuten Laden der Benutzerdaten nach Namensänderung |

## Verwendete Imports
- React: useState
- Mantine: Group, Stack, Text, ThemeIcon, TextInput, PasswordInput, ActionIcon, notifications (@mantine/notifications)
- Sonstige: @phosphor-icons/react (Calendar, Check, Envelope, LockKey, PencilSimple, User, X)

## Verwendete Endpoints/APIs
authClient.ts: authClient (verwendet `authClient.updateUser` und `authClient.changePassword`)

## Verwendete eigene Komponenten
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Group, Stack, Text, ThemeIcon, TextInput, PasswordInput, ActionIcon
