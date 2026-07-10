# ArchivedCampaignsPage

**Typ:** Seite

## Beschreibung
Listet alle archivierten Kampagnen des Nutzers in einem Grid aus `CampaignCard`-Komponenten auf. Je nach Rolle des Nutzers (DM oder Spieler) werden Aktionen zum Wiederherstellen, Löschen oder Verlassen der Kampagne angeboten. Während des Ladens wird ein Ladehinweis angezeigt, bei leerer Liste ein entsprechender Hinweistext.

## Dateipfad
`src/pages/campaign/ArchivedCampaignsPage.tsx`

## Routing
- **URL-Pfad:** `/campaigns/archived`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Title, SimpleGrid
- Sonstige: @tanstack/react-query (useQuery, useMutation, useQueryClient)

## Verwendete Endpoints/APIs
- campaigns.ts: deleteCampaign, fetchArchivedCampaigns, leaveCampaign, patchArchiveStatus

## Verwendete eigene Komponenten
- [CampaignCard](../../components/campaign/CampaignCard.md)

## Verwendete Mantine-Komponenten
Title, SimpleGrid
