# ProfileAvatarConfig

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zeigt das aktuelle Profilbild eines Benutzers an und ermöglicht das Hochladen eines neuen Avatars über einen Datei-Auswahl-Dialog. Nach erfolgreichem Upload wird eine Erfolgs-Notification angezeigt und die Benutzerdaten werden per `refetch` neu geladen; bei einem Fehler erscheint eine Fehler-Notification.

## Dateipfad
`src/components/auth/ProfileAvatarConfig.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (z. B. im Profil-/Einstellungsbereich, zusammen mit `ProfileDataSettings`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| user | any | Benutzerobjekt, aus dem u. a. `image` und `name` gelesen werden |
| refetch | () => Promise<any> | Funktion zum erneuten Laden der Benutzerdaten nach Avatar-Update |

## Verwendete Imports
- React: useState, useEffect
- Mantine: Avatar, Box, FileButton, Group, LoadingOverlay, Stack, notifications (@mantine/notifications)
- Sonstige: @phosphor-icons/react (Check, X)

## Verwendete Endpoints/APIs
user.ts: uploadAvatar

## Verwendete eigene Komponenten
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Stack, Group, Box, LoadingOverlay, Avatar, FileButton
