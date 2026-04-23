import { db } from '..';
import { campaigns } from '../schema/campaigns';
import { eq } from "drizzle-orm";

export const selectAllCampaigns = async () => {
  const result = await db.select().from(campaigns);

  return result;
};

export const selectCampaignById = async (id: number) => {
  const result = await db.select().from(campaigns).where(eq(campaigns.id, id));

  return result;
};
