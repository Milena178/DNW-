import { characters } from '@shared/db/schema/characters';
import { db } from '..';
import { eq, and } from 'drizzle-orm';
import { charactersToCampaigns } from '@shared/db/schema/charactersToCampaigns';
import { campaigns } from '@shared/db/schema/campaigns';

export const selectAllCharacters = async () => {
  const result = await db.select().from(characters);

  return result;
};

export const selectCharacterById = async (id: number) => {
  const result = await db.select().from(characters).where(eq(characters.id, id));

  return result.length !== 1 ? null : result[0];
};

// !TODO: this query is not working properly, it always returns all characters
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

export const insertCharacter = async (character: typeof characters.$inferInsert) => {
  const result = await db.insert(characters).values(character).returning();
  return result[0];
};

export const updateCharacterById = async (
  id: number,
  character: Partial<typeof characters.$inferInsert>
) => {
  const result = await db
    .update(characters)
    .set(character)
    .where(eq(characters.id, id))
    .returning();

  return result;
};

export const deleteCharacterById = async (id: number, player: string) => {
  const deleted = await db
    .delete(characters)
    .where(and(eq(characters.id, id), eq(characters.player, player)))
    .returning();

  return deleted;
};
