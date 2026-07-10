# CampaignDetailTab

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Übersichts-Tab einer Kampagne aus Sicht des Dungeon Masters: zeigt Titel, Bild und Beschreibung der Kampagne, die Mitspieler-Sektion sowie ein Grid der Charaktere in der Kampagne. Bietet Aktionen zum Bearbeiten der Kampagne, Einladen und Verwalten von Spielern sowie zum Anzeigen von Charakterdetails über Modals.

## Dateipfad
`src/components/campaignDetail/CampaignDetailTab.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (Tab "Überblick" für DMs in `CampaignNavigationTabs`).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaign | CampaignSelectType | Die anzuzeigende Kampagne |
| isDM | boolean | Ob der aktuelle Benutzer Dungeon Master ist |

## Verwendete Imports
- React: useState
- Mantine: Box, Grid, Group, Image, Loader, Text, Title, useDisclosure (@mantine/hooks), useElementSize (@mantine/hooks)
- Sonstige: @tanstack/react-query (useQuery), react-router (useNavigate), @phosphor-icons/react (PencilSimple), @shared/db/schema/campaigns (CampaignSelectType), @shared/index (CharacterWithPlayerType)

## Verwendete Endpoints/APIs
- character.ts: fetchCharacterByCampaignId
- authClient.ts: useSession

## Verwendete eigene Komponenten
- [CharacterCard](../character/CharacterCard.md)
- [CharacterDetailModal](../character/CharacterDetailModal.md)
- [EditCampaignModal](../campaign/EditCampaignModal.md)
- [StyledCard](../global/styledCard/StyledCard.md)
- [StyledDivider, StyledDividerWithLabel](../global/styledDivider/StyledDivider.md)
- [CampaignPlayersSection](./CampaignPlayersSection.md)
- [InvitePlayerModal](./InvitePlayerModal.md)
- [LeaveCampaignModal](./LeaveCampaignModal.md)
- [ManagePlayersModal](./ManagePlayersModal.md)
- [Button](../global/button/Button.md)

## Verwendete Mantine-Komponenten
Box, Grid, Grid.Col, Group, Image, Loader, Text, Title
