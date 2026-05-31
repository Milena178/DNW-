import { campaigns } from '@shared/db/schema/campaigns';
import { usersCampaigns } from '@shared/db/schema/usersCampaigns';
import { db } from '..';
import { eq, and } from 'drizzle-orm';

export const selectAllCampaigns = async () => {
  const result = await db
    .select({
      id: campaigns.id,
      title: campaigns.title,
      description: campaigns.description,
      isArchived: campaigns.isArchived,
      createdAt: campaigns.createdAt,
      updatedAt: campaigns.updatedAt,
      userRole: usersCampaigns.role,
    })
    .from(campaigns)
    .innerJoin(usersCampaigns, eq(usersCampaigns.campaignId, campaigns.id))
    .where(eq(campaigns.isArchived, false));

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
      isArchived: campaigns.isArchived,
      createdAt: campaigns.createdAt,
      updatedAt: campaigns.updatedAt,
      userRole: usersCampaigns.role,
    })
    .from(campaigns)
    .innerJoin(usersCampaigns, eq(usersCampaigns.campaignId, campaigns.id))
    .where(and(eq(usersCampaigns.userId, userId), eq(campaigns.isArchived, false)));

  return result;
};

export const selectArchivedCampaigns = async () => {
  const result = await db.select().from(campaigns).where(eq(campaigns.isArchived, true));

  return result;
};

export const selectArchivedCampaignsByUserId = async (userId: string) => {
  const result = await db
    .select({
      id: campaigns.id,
      title: campaigns.title,
      description: campaigns.description,
      isArchived: campaigns.isArchived,
      createdAt: campaigns.createdAt,
      updatedAt: campaigns.updatedAt,
      userRole: usersCampaigns.role,
    })
    .from(campaigns)
    .innerJoin(usersCampaigns, eq(usersCampaigns.campaignId, campaigns.id))
    .where(and(eq(usersCampaigns.userId, userId), eq(campaigns.isArchived, true)));

  return result;
};

export const updateCampaignArchiveStatus = async (id: number, isArchived: boolean) => {
  const result = await db
    .update(campaigns)
    .set({ isArchived })
    .where(eq(campaigns.id, id))
    .returning();

  return result[0] ?? null;
};

export const deleteCampaignById = async (id: number) => {
  const result = await db.delete(campaigns).where(eq(campaigns.id, id)).returning();

  return result[0] ?? null;
};
