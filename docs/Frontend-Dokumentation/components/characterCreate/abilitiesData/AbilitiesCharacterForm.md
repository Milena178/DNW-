# AbilitiesCharacterForm

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Zweiter Schritt der Charaktererstellung: Lädt anhand der im Charaktererstellungs-Formular gewählten Rasse die initialen Fähigkeitswerte per Query, stellt einen `AbilitiesSelectionProvider`-Kontext bereit und schaltet zwischen zwei internen Zuständen (`main`/`sub`) um. Im Zustand `main` wird `MainAbilitiesForm` (Würfelwerte den Hauptfähigkeiten zuweisen) angezeigt, im Zustand `sub` `SubAbilitiesForm` (Unterfähigkeiten anpassen und Charakter erstellen). Während des Ladens der initialen Daten wird ein `Loader` angezeigt.

## Dateipfad
`src/components/characterCreate/abilitiesData/AbilitiesCharacterForm.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente im Charaktererstellungs-Formular verwendet (Schritt "Fähigkeiten" in `pages/character/create/CharacterCreatePage.tsx`, dort als Inhalt eines `Stepper.Step`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaignId | `number` | ID der Kampagne, für die der Charakter erstellt wird; wird an `SubAbilitiesForm` weitergereicht. |

## Verwendete Imports
- React: useState
- Mantine: Loader, Title
- Sonstige: `useQuery` aus `@tanstack/react-query`

## Verwendete Endpoints/APIs
`characterCreation.ts`: `getInitialAbilitiesForCharacter`

## Verwendete eigene Komponenten
- [MainAbilitiesForm](./MainAbilitiesForm.md)
- [SubAbilitiesForm](./SubAbilitiesForm.md)
- [StyledCard](../../global/styledCard/StyledCard.md)

## Verwendete Mantine-Komponenten
Loader, Title
