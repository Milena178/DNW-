import { useDisclosure } from '@mantine/hooks';
import { Button } from '@mantine/core';
import { fetchAllCampaigns } from '../../api/campaigns';
import { CampaignCarousel } from '../../components/dashboard/CampaignCarousel';
import { JoinCampaignModal } from '../../components/dashboard/JoinCampaignModal';
import { useQuery } from '@tanstack/react-query';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';

export const CampaignOverviewPage = () => {
  const { data } = useQuery({
    queryKey: ['allCampaigns'],
    queryFn: () => fetchAllCampaigns(),
  });

  const [opened, { open, close }] = useDisclosure(false);

  if (!data || data.length === 0) return <>KEINE KAMPAGNEN GEFUNDEN</>;

  // TEMPORÄR - hier muss das Backend später die verschiedenen Rollen geben
  const dmCampaigns = data as CampaignSelectType[];
  const playerCampaigns = data as CampaignSelectType[];

  return (
    <>
      <h1>Deine Kampagnen</h1>

      {/* Bereich für DM-Kampagnen */}
      <h2>Hier bist du Dungeon-Master</h2>
      <Button>Neue Kampagne erstellen</Button>
      <CampaignCarousel campaigns={dmCampaigns} isDM={true} />

      {/* Bereich für Spieler-Kampagnen */}
      <h2>Hier bist du Spieler</h2>

      <Button
        variant='default'
        onClick={open}
      >
        Einer Kampagne beitreten
      </Button>
      <CampaignCarousel campaigns={playerCampaigns} />

      {/* Popup zum Kampagnenbeitritt */}
      <JoinCampaignModal
        opened={opened}
        onClose={close}
        campaigns={data as CampaignSelectType[]}
      />
    </>
  );
};
