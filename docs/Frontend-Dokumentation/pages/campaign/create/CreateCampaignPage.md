# CreateCampaignPage

**Typ:** Seite

## Beschreibung
Zentrierte Seite, die das Formular zum Erstellen einer neuen Kampagne (`CreateCampaignForm`) anzeigt. Die Seite selbst enthält keine Logik, sondern dient als Layout-Wrapper für das Formular.

## Dateipfad
`src/pages/campaign/create/CreateCampaignPage.tsx`

## Routing
- **URL-Pfad:** `/campaign/create`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Center
- Sonstige: keine

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [CreateCampaignForm](../../../components/campaign/create/CreateCampaignForm.md)

## Verwendete Mantine-Komponenten
Center
