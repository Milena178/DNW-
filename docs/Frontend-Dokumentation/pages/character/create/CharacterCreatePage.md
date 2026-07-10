# CharacterCreatePage

**Typ:** Seite

## Beschreibung
Mehrstufiger Assistent (Stepper) zum Erstellen eines neuen Charakters mit den Schritten "Allgemein", "Fähigkeiten" und "Talente". Die Kampagnen-ID wird aus dem Query-Parameter `campaignId` gelesen; fehlt sie, wird zum Dashboard weitergeleitet. Der Formularzustand wird über einen `CharacterCreateFormProvider`-Context verwaltet und an die jeweiligen Schritt-Formulare weitergegeben.

## Dateipfad
`src/pages/character/create/CharacterCreatePage.tsx`

## Routing
- **URL-Pfad:** `/character/create`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: useEffect, useState
- Mantine: Stepper, Stepper.Step
- Sonstige: @phosphor-icons/react (CaretDoubleUpIcon, CheckCircleIcon, HexagonIcon, PersonIcon), react-router (useNavigate, useSearchParams)

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe (Formularkontext `CharacterCreateFormContext` aus `src/contexts` wird verwendet, kein API-Modul aus `src/api`).

## Verwendete eigene Komponenten
- [GeneralCharacterForm](../../../components/characterCreate/generalData/GeneralCharacterForm.md)
- [AbilitiesCharacterForm](../../../components/characterCreate/abilitiesData/AbilitiesCharacterForm.md)
- [TalentsCharacterForm](../../../components/characterCreate/talentsData/TalentsCharacterForm.md)

## Verwendete Mantine-Komponenten
Stepper, Stepper.Step
