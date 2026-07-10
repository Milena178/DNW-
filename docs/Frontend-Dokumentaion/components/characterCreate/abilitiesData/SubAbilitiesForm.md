# SubAbilitiesForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Letzter Schritt der Fähigkeiten-Zuweisung: Zeigt die aus den Hauptfähigkeiten abgeleiteten Unterfähigkeiten in einer `CharacterAbilitiesTable` an und erlaubt über den Hook `useSubAbilitiesExtraPoints` das Verteilen zusätzlicher Punkte auf Haupt- und Unterfähigkeiten. Über einen Zurück-Button kann zu `MainAbilitiesForm` gewechselt werden, über einen Abschließen-Button wird der Charakter mittels `createCharacter` erstellt, es werden Erfolgs-/Fehlermeldungen (Notifications) angezeigt, betroffene React-Query-Caches invalidiert und anschließend zur Kampagnenübersicht navigiert. Während der Erstellung wird ein `Overlay` mit Ladeanzeige eingeblendet.

## Dateipfad
`src/components/characterCreate/abilitiesData/SubAbilitiesForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente im Charaktererstellungs-Formular verwendet, gerendert von `AbilitiesCharacterForm` im Formularzustand `sub`. Navigiert nach erfolgreicher Erstellung zu `/campaign/:campaignId/overview`.

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| changeFormState | `Dispatch<SetStateAction<'main' \| 'sub'>>` | Setzt den übergeordneten Formularzustand (Wechsel zurück zu `MainAbilitiesForm`). |
| assignments | `AbilityAssignment[]` | Zuweisungen der Hauptfähigkeiten (Würfelwert, Modifikator, Gesamtwert). |
| mainAbilityExtraPoints | `Record<string, number>` | Zusätzlich verteilte Punkte pro Hauptfähigkeit. |
| setMainAbilityExtraPoints | `Dispatch<SetStateAction<Record<string, number>>>` | Setzt die zusätzlichen Punkte der Hauptfähigkeiten. |
| subAbilityExtraPoints | `Record<string, number>` | Zusätzlich verteilte Punkte pro Unterfähigkeit. |
| setSubAbilityExtraPoints | `Dispatch<SetStateAction<Record<string, number>>>` | Setzt die zusätzlichen Punkte der Unterfähigkeiten. |
| campaignId | `number` | ID der Kampagne, für die der Charakter erstellt wird. |

## Verwendete Imports
- React: useState
- Mantine: ActionIcon, Group, Tooltip, Overlay, Loader, Flex, Box
- Sonstige: `ArrowLeftIcon`, `ArrowRightIcon`, `Check`, `X` aus `@phosphor-icons/react`; `useNavigate` aus `react-router`; `useQueryClient` aus `@tanstack/react-query`; Hook `useSubAbilitiesExtraPoints` aus `src/hooks/useSubAbilitiesExtraPoints`; `notifications` aus `@mantine/notifications`

## Verwendete Endpoints/APIs
`characterCreation.ts`: `createCharacter`

## Verwendete eigene Komponenten
- [CharacterAbilitiesTable](../../characterDetail/CharacterAttributesTable.md)

## Verwendete Mantine-Komponenten
ActionIcon, Group, Tooltip, Overlay, Loader, Flex, Box
