import {
  campaignWithRoleSchema,
  type CampaignSelectType,
} from '@shared/db/schema/campaigns';
import { buildUrl } from './helper';

export const fetchAllCampaigns = async (): Promise<CampaignSelectType[] | null> => {
  try {
    const response = await fetch(buildUrl('/campaign/all'), {
      credentials: 'include',
    });
    const data = await response.json();

    const parsedData = campaignWithRoleSchema.array().safeParse(data);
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

    const parsedData = campaignWithRoleSchema.safeParse(data[0]);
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

export const fetchArchivedCampaigns = async (): Promise<CampaignSelectType[] | null> => {
  try {
    const response = await fetch(buildUrl('/campaign/archive'), {
      credentials: 'include',
    });
    const data = await response.json();

    const parsedData = campaignWithRoleSchema.array().safeParse(data);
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

export const patchArchiveStatus = async (
  id: number,
  isArchived: boolean
): Promise<CampaignSelectType | null> => {
  try {
    const response = await fetch(buildUrl(`/campaign/${id}/archive`), {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isArchived }),
    });
    const data = await response.json();

    const parsedData = campaignWithRoleSchema.safeParse(data);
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

export const deleteCampaign = async (id: number) => {
  const res = await fetch(buildUrl(`/campaign/${id}`), {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
};
