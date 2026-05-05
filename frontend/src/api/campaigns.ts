import {
  campaignSelectSchema,
  type CampaignSelectType,
} from '@shared/db/schema/campaigns';

export const fetchAllCampaigns = async (): Promise<CampaignSelectType[] | null> => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL_V1 || 'http://localhost:3000/api/v1';
    const response = await fetch(`${apiUrl}/campaign/all`);
    const data = await response.json();

    const parsedData = campaignSelectSchema.array().safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CampaignSelectType[];
  } catch (err) {
    console.error(err);
    return null;
  }
};
