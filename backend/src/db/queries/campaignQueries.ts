import { campaigns } from '@shared/db/schema/campaigns';
import { usersCampaigns } from '@shared/db/schema/usersCampaigns';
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

export const selectCampaignsByUserId = async (userId: string) => {
  const result = await db
    .select({
      id: campaigns.id,
      title: campaigns.title,
      description: campaigns.description,
      createdAt: campaigns.createdAt,
      updatedAt: campaigns.updatedAt,
      userRole: usersCampaigns.role,
    })
    .from(campaigns)
    .innerJoin(usersCampaigns, eq(usersCampaigns.campaignId, campaigns.id))
    .where(eq(usersCampaigns.userId, userId));

  return result;
};
