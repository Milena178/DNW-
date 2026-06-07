import {
  CampaignInsertType,
  campaigns,
  characters,
  charactersToCampaigns,
  usersCampaigns,
} from '@shared/index';
import { db } from '..';
import { eq, inArray } from 'drizzle-orm';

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

export const updateCampaignDetails = async (
  id: number,
  data: { title?: string; description?: string | null; image?: string | null }
) => {
  const result = await db
    .update(campaigns)
    .set(data)
    .where(eq(campaigns.id, id))
    .returning();
  return result[0] ?? null;
};

export const updateCampaignArchiveStatus = async (id: number, isArchived: boolean) => {
  const result = await db
    .update(campaigns)
    .set({ isArchived })
    .where(eq(campaigns.id, id))
    .returning();

  return result[0] ?? null;
};
