import { campaigns } from '@shared/db/schema/campaigns';
import { db } from '..';
import { eq } from 'drizzle-orm';

export const selectAllCampaigns = async () => {
  const result = await db.select().from(campaigns);

  return result;
};

export const selectCampaignById = async (id: number) => {
  const result = await db.select().from(campaigns).where(eq(campaigns.id, id));

  return result;
};
