import { db } from '..';
import { charactersToCampaigns } from '../schema/charactersToCampaigns';
import { characters } from '../schema/characters';
import { eq } from 'drizzle-orm';
import { campaigns } from '../schema/campaigns';

export const selectAllCharacters = async () => {
  const result = await db.select().from(characters);

  return result;
};

export const selectCharacterById = async (id: number) => {
  const result = await db.select().from(characters).where(eq(characters.id, id));

  return result.length !== 1 ? null : result[0];
};

// !TODO: this query is not working properly, it always return all characters
export const selectAllCharactersInCampaign = async (campaignId: number) => {
  const result = await db
    .select()
    .from(characters)
    .leftJoin(charactersToCampaigns, eq(charactersToCampaigns.campaignId, campaignId))
    .leftJoin(campaigns, eq(charactersToCampaigns.campaignId, campaigns.id));

  return result;
};

export const selectAllCharactersByPlayer = async (player: string) => {
  const result = await db.select().from(characters).where(eq(characters.player, player));

  return result;
};
