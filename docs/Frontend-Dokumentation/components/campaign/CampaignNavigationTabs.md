# CampaignNavigation

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Steuert die Tab-Navigation innerhalb einer Kampagne (Überblick, Charaktere, NPCs, Kreaturen, Materialien) und zeigt je nach Rolle des Benutzers (DM oder Spieler) unterschiedliche Tabs an. Lädt die Kampagnendaten per React Query anhand der URL-Parameter und synchronisiert den aktiven Tab mit der Route.

## Dateipfad
`src/components/campaign/CampaignNavigationTabs.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (vermutlich auf der Kampagnendetailseite, gesteuert über die URL-Parameter `id` und `tab`).

## Props
Keine Props.

## Verwendete Imports
- React: useEffect, useState
- Mantine: Tabs
- Sonstige: react-router (useParams, useNavigate), @tanstack/react-query (useQuery)

## Verwendete Endpoints/APIs
campaigns.ts: fetchCamapignById

## Verwendete eigene Komponenten
- [CharacterDetailView](../characterDetail/CharacterDetailView.md)
- [CampaignDetailTab](../campaignDetail/CampaignDetailTab.md)
- [NpcOverview (NpcOverviewTemp)](../npc/NpcOverviewTemp.md)
- [MaterialTabTemp](../material/MaterialTabTemp.md)
- [MyCreatureTabTemp](../creatures/MyCreatureTabTemp.md)
- [AllCharactersTab](../campaignDetail/AllCharactersTab.md)

## Verwendete Mantine-Komponenten
Tabs, Tabs.List, Tabs.Tab, Tabs.Panel
