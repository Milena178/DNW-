import {
  campaignSelectSchema,
  type CampaignSelectType,
} from '@shared/db/schema/campaigns';
import { buildUrl } from './helper';

export const fetchAllCampaigns = async (): Promise<CampaignSelectType[] | null> => {
  try {
    const response = await fetch(buildUrl('/campaign/all'), {
      credentials: 'include',
    });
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

export const fetchCamapignById = async (
  id: string | undefined
): Promise<CampaignSelectType | null> => {
  if (id == null) return null;

  try {
    const response = await fetch(buildUrl(`/campaign/${id}`));
    const data = await response.json();

    const parsedData = campaignSelectSchema.safeParse(data[0]);
    if (!parsedData.success) {
      console.error(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CampaignSelectType;
  } catch (err) {
    console.error(err);
    return null;
  }
};
