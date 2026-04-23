import { db } from '..';
import { campaigns } from '../schema/campaigns';

export const selectAllCampaigns = async () => {
  const result = await db.select().from(campaigns);

  return result;
};
