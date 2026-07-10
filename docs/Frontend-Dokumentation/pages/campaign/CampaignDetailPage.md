# CampaignDetailPage

**Typ:** Seite

## Beschreibung
Container-Seite für die Detailansicht einer Kampagne. Sie rendert lediglich die `CampaignNavigation`-Komponente (Tabs), welche die eigentlichen Inhalte je nach ausgewähltem Tab anzeigt.

## Dateipfad
`src/pages/campaign/CampaignDetailPage.tsx`

## Routing
- **URL-Pfad:** `/campaign/:id/:tab?`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Box, Stack
- Sonstige: keine

## Verwendete Endpoints/APIs
Keine direkten API-Aufrufe.

## Verwendete eigene Komponenten
- [CampaignNavigation (CampaignNavigationTabs.tsx)](../../components/campaign/CampaignNavigationTabs.md)

## Verwendete Mantine-Komponenten
Box, Stack
