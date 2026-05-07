import {
  campaignSelectSchema,
  type CampaignSelectType,
} from '@shared/db/schema/campaigns';
import { z } from 'zod';

export async function fetchCampaign(id: number): Promise<CampaignSelectType | null> {
  try {
    const apiUrl = import.meta.env.VITE_API_URL_V1 || 'http://localhost:3000/api/v1';
    const response = await fetch(`${apiUrl}/campaign/${id}`);
    const data = await response.json();

    const parsedData = campaignSelectSchema.safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.data);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CampaignSelectType;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function fetchCampaigns() {
  try {
    const apiUrl = import.meta.env.VITE_API_URL_V1 || 'http://localhost:3000/api/v1';

    const response = await fetch(`${apiUrl}/campaign/all`);
    const data = await response.json();

    const parsed = z.array(campaignSelectSchema).safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error);
      throw new Error('Invalid campaign list');
    }

    return parsed.data;
  } catch (err) {
    console.error(err);
    return [];
  }
}
