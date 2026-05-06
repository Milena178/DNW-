import { useEffect, useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { Button, Modal } from '@mantine/core';
import { fetchCampaigns } from '../api/campaign';
import { CampaignCarousel } from '../components/CampaignCarousel';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { JoinCampaignModal } from '../components/JoinCampaignModal';

export const CampaignOverviewPage = () => {

  const [campaigns, setCampaigns] = useState<CampaignSelectType[]>([]);

  const [opened, { open, close }] = useDisclosure(false);

  useEffect(() => {
    fetchCampaigns().then(setCampaigns);
  }, []);

  // TEMPORÄR - hier muss das Backend später die verschiedenen Rollen geben
  const dmCampaigns = campaigns;
  const playerCampaigns = campaigns;

  return(
    <>
      <h1>Deine Kampagnen</h1>

      {/* Bereich für DM-Kampagnen */}
      <h2>Hier bist du Dungeon-Master</h2>
      <Button>Neue Kampagne erstellen</Button>
      <CampaignCarousel campaigns={dmCampaigns} />
      

      {/* Bereich für Spieler-Kampagnen */}
      <h2>Hier bist du Spieler</h2>
      
      <Button variant="default" onClick={open}>Einer Kampagne beitreten</Button>
      <CampaignCarousel campaigns={playerCampaigns} />

      {/* Popup zum Kampagnenbeitritt */}
      <JoinCampaignModal
        opened={opened}
        onClose={close}
        campaigns={campaigns}
      />
    </> 
  )
};
