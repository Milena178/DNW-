import { type CampaignInsertType, campaigns } from '@shared/db/schema/campaigns';
import { usersCampaigns } from '@shared/db/schema/usersCampaigns';
import { db } from '..';
import { eq, and, inArray } from 'drizzle-orm';
import { user } from '@shared/db/schema/auth';
import { characters, charactersToCampaigns } from '@shared/index';

export const selectAllCampaigns = async () => {
  const result = await db
    .select({
      id: campaigns.id,
      title: campaigns.title,
      description: campaigns.description,
      image: campaigns.image,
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

export const selectCampaignById = async (id: number, userId?: string) => {
  if (userId) {
    const result = await db
      .select({
        id: campaigns.id,
        title: campaigns.title,
        description: campaigns.description,
        image: campaigns.image,
        isArchived: campaigns.isArchived,
        createdAt: campaigns.createdAt,
        updatedAt: campaigns.updatedAt,
        userRole: usersCampaigns.role,
      })
      .from(campaigns)
      .innerJoin(
        usersCampaigns,
        and(
          eq(usersCampaigns.campaignId, campaigns.id),
          eq(usersCampaigns.userId, userId)
        )
      )
      .where(eq(campaigns.id, id));

    return result[0] ?? null;
  }

  // Fallback ohne userId (für joinCampaign-Check)
  const result = await db.select().from(campaigns).where(eq(campaigns.id, id));
  return result[0] ?? null;
};

export const selectCampaignsByUserId = async (userId: string) => {
  const result = await db
    .select({
      id: campaigns.id,
      title: campaigns.title,
      description: campaigns.description,
      image: campaigns.image,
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
      image: campaigns.image,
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
  return await db.transaction(async tx => {
    const charsInCampaign = await tx
      .select({ id: characters.id })
      .from(characters)
      .innerJoin(
        charactersToCampaigns,
        eq(charactersToCampaigns.characterId, characters.id)
      )
      .where(eq(charactersToCampaigns.campaignId, id));

    const charIds = charsInCampaign.map(c => c.id);

    if (charIds.length > 0) {
      await tx.delete(characters).where(inArray(characters.id, charIds));
    }

    const result = await tx.delete(campaigns).where(eq(campaigns.id, id)).returning();

    return result[0] ?? null;
  });
};

export const insertCampaignWithDM = async (
  campaignData: Pick<CampaignInsertType, 'title' | 'description'> & { image?: string },
  userId: string
) => {
  return await db.transaction(async tx => {
    const [newCampaign] = await tx
      .insert(campaigns)
      .values({
        title: campaignData.title,
        description: campaignData.description,
        image: campaignData.image,
        isArchived: false,
      })
      .returning();

    await tx.insert(usersCampaigns).values({
      userId: userId,
      campaignId: newCampaign.id,
      role: 'dm',
    });

    return newCampaign;
  });
};

export const checkUserInCampaign = async (campaignId: number, userId: string) => {
  const result = await db
    .select()
    .from(usersCampaigns)
    .where(
      and(eq(usersCampaigns.campaignId, campaignId), eq(usersCampaigns.userId, userId))
    );

  return result.length > 0;
};

export const insertPlayerToCampaign = async (campaignId: number, userId: string) => {
  const result = await db
    .insert(usersCampaigns)
    .values({
      campaignId: campaignId,
      userId: userId,
      role: 'player',
    })
    .returning();

  return result[0] ?? null;
};

export const getUserCampaignMembership = async (campaignId: number, userId: string) => {
  const result = await db
    .select()
    .from(usersCampaigns)
    .where(
      and(eq(usersCampaigns.campaignId, campaignId), eq(usersCampaigns.userId, userId))
    );

  return result[0] ?? null;
};

export const removeUserFromCampaign = async (campaignId: number, userId: string) => {
  return await db.transaction(async tx => {
    const userCharsInCampaign = await tx
      .select({ id: characters.id })
      .from(characters)
      .innerJoin(
        charactersToCampaigns,
        eq(charactersToCampaigns.characterId, characters.id)
      )
      .where(
        and(
          eq(characters.userId, userId),
          eq(charactersToCampaigns.campaignId, campaignId)
        )
      );

    const charIds = userCharsInCampaign.map(c => c.id);

    if (charIds.length > 0) {
      await tx.delete(characters).where(inArray(characters.id, charIds));
    }

    const result = await tx
      .delete(usersCampaigns)
      .where(
        and(eq(usersCampaigns.campaignId, campaignId), eq(usersCampaigns.userId, userId))
      )
      .returning();

    return result[0] ?? null;
  });
};

export const selectPlayersByCampaignId = async (campaignId: number) => {
  const result = await db
    .select({
      id: user.id,
      name: user.name,
      role: usersCampaigns.role,
      image: user.image,
    })
    .from(usersCampaigns)
    .innerJoin(user, eq(usersCampaigns.userId, user.id))
    .where(eq(usersCampaigns.campaignId, campaignId));

  return result;
};
