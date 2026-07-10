# PlayerCampaignDetailTab

**Typ:** Komponente (auf einer Seite verwendet)

## Beschreibung
Übersichts-Tab einer Kampagne aus Sicht eines Spielers: zeigt Titel, Bild und (per Spoiler einklappbare) Beschreibung der Kampagne, die Mitspieler-Sektion mit Option die Kampagne zu verlassen sowie ein Grid der Charaktere in der Kampagne mit der Möglichkeit, einen eigenen Charakter hinzuzufügen.

## Dateipfad
`src/components/campaignDetail/PlayerCampaignDetailTab.tsx`

## Routing
Keine eigene Route. Wird als Unterkomponente verwendet (Überblicks-Tab für Spieler, alternativ zu `CampaignDetailTab` für DMs).

## Props
| Name | Typ | Beschreibung |
|------|-----|--------------|
| campaign | CampaignSelectType | Die anzuzeigende Kampagne |

## Verwendete Imports
- React: useState
- Mantine: Button, Divider, Grid, Group, Image, Loader, Spoiler, Text, Title, useDisclosure (@mantine/hooks)
- Sonstige: @tanstack/react-query (useQuery), react-router (useNavigate), @phosphor-icons/react (SignOutIcon, UserPlusIcon), @shared/db/schema/campaigns (CampaignSelectType), @shared/index (CharacterWithPlayerType)

## Verwendete Endpoints/APIs
- character.ts: fetchCharacterByCampaignId
- authClient.ts: useSession

## Verwendete eigene Komponenten
- [CharacterCard](../character/CharacterCard.md)
- [CharacterDetailModal](../character/CharacterDetailModal.md)
- [StyledCard](../global/styledCard/StyledCard.md)
- [StyledDivider](../global/styledDivider/StyledDivider.md)
- [LeaveCampaignModal](./LeaveCampaignModal.md)
- [CampaignPlayersSection](./CampaignPlayersSection.md)

## Verwendete Mantine-Komponenten
Button, Divider, Grid, Grid.Col, Group, Image, Loader, Spoiler, Text, Title
