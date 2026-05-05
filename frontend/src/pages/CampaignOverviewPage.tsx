import { useEffect, useState } from 'react';
import { fetchCampaigns } from '../api/campaign';
import { CampaignCarousel } from '../components/CampaignCarousel';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';

export const CampaignOverviewPage = () => {

  const [campaigns, setCampaigns] = useState<CampaignSelectType[]>([]);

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
      <CampaignCarousel campaigns={dmCampaigns} />
      
      {/* Bereich für Spieler-Kampagnen */}
      <h2>Hier bist du Spieler</h2>
      <CampaignCarousel campaigns={playerCampaigns} />
    </> 
  )
};
