# CampaignOverviewPage

**Typ:** Seite

## Beschreibung
Dashboard-Seite, die alle Kampagnen des eingeloggten Nutzers anzeigt, aufgeteilt in Abschnitte "Hier bist du Dungeon-Master" und "Hier bist du Spieler". Bietet Aktionen zum Erstellen einer neuen Kampagne, zum Beitreten über ein Modal (`JoinCampaignModal`) sowie zum Archivieren, Löschen oder Verlassen einzelner Kampagnen über `CampaignCard`. Zeigt Lade- und Leerzustände an.

## Dateipfad
`src/pages/dashboard/CampaignOverviewPage.tsx`

## Routing
- **URL-Pfad:** `/dashboard`
- **Zugriff:** Nur mit Login (ProtectedRoute)
- **Route-Definition:** `src/routes.ts`

## Props
Keine Props (wird direkt über den Router gerendert).

## Verwendete Imports
- React: keine Hooks direkt verwendet
- Mantine: Box, Loader, Text, Title, useDisclosure (aus `@mantine/hooks`)
- Sonstige: @tanstack/react-query (useQuery, useMutation, useQueryClient), react-router (useNavigate)

## Verwendete Endpoints/APIs
- campaigns.ts: fetchAllCampaigns, deleteCampaign, leaveCampaign, patchArchiveStatus

## Verwendete eigene Komponenten
- [JoinCampaignModal](../../components/dashboard/JoinCampaignModal.md)
- [Button](../../components/global/button/Button.md)
- [CampaignCard](../../components/campaign/CampaignCard.md)

## Verwendete Mantine-Komponenten
Box, Loader, Text, Title
