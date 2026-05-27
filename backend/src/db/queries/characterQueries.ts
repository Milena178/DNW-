import {
  CharacterInsertType,
  CharacterUpdateType,
  characters,
} from '@shared/db/schema/characters';
import { db } from '..';
import { eq, and } from 'drizzle-orm';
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

export const selectCharactersByPlayerAndCampaignId = async (
  player: string,
  campaignId: number
) => {
  const result = await db
    .select()
    .from(characters)
    .innerJoin(
      charactersToCampaigns,
      eq(charactersToCampaigns.characterId, characters.id)
    )
    .where(
      and(eq(charactersToCampaigns.campaignId, campaignId), eq(characters.player, player))
    );

  return result;
};

export const insertCharacter = async (character: CharacterInsertType) => {
  const result = await db.insert(characters).values(character).returning();
  return result[0];
};

export const updateCharacterById = async (id: number, character: CharacterUpdateType) => {
  const result = await db
    .update(characters)
    .set(character)
    .where(eq(characters.id, id))
    .returning();

  return result[0];
};

export const deleteCharacterById = async (id: number, player: string) => {
  const deleted = await db
    .delete(characters)
    .where(and(eq(characters.id, id), eq(characters.player, player)))
    .returning();

  return deleted;
};
