import campaign1 from '../assets/campaign_1.png';
import campaign2 from '../assets/campaign_2.png';
import campaign3 from '../assets/campaign_3.png';
import campaign4 from '../assets/campaign_4.png';
import campaign5 from '../assets/campaign_5.png';

const CAMPAIGN_IMAGES = [campaign1, campaign2, campaign3, campaign4, campaign5];

export const getCampaignImage = (campaignId: number) => {
  return CAMPAIGN_IMAGES[(campaignId - 1) % CAMPAIGN_IMAGES.length];
};
