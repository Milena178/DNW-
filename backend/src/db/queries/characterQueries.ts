import { CharacterInsertType, characters } from '@shared/db/schema/characters';
import { db } from '..';
import { eq } from 'drizzle-orm';
import { charactersToCampaigns } from '@shared/db/schema/charactersToCampaigns';

export const selectAllCharacters = async () => {
  const result = await db.select().from(characters);

  return result;
};

export const selectCharacterById = async (id: number) => {
  const result = await db.select().from(characters).where(eq(characters.id, id));

  return result.length !== 1 ? null : result[0];
};

export const selectAllCharactersInCampaign = async (campaignId: number) => {
  const result = await db
    .select({ character: characters })
    .from(characters)
    .innerJoin(
      charactersToCampaigns,
      eq(charactersToCampaigns.characterId, characters.id)
    )
    .where(eq(charactersToCampaigns.campaignId, campaignId));
  return result.map(r => r.character);
};

export const selectAllCharactersByPlayer = async (player: string) => {
  const result = await db.select().from(characters).where(eq(characters.player, player));

  return result;
};

export const insertCharacter = async (character: CharacterInsertType) => {
  const result = await db.insert(characters).values(character).returning();
  return result[0];
};
