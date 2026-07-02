import {
  CharacterInsertType,
  CharacterUpdateType,
  characters,
} from '@shared/db/schema/characters';
import { db } from '..';
import { eq, and } from 'drizzle-orm';
import { charactersToCampaigns } from '@shared/db/schema/charactersToCampaigns';
import { characterBasicStats } from '@shared/db/schema/characterBasicStats';
import { campaigns, user } from '@shared/index';

export const selectAllCharacters = async () => {
  const result = await db.select().from(characters);

  return result;
};

export const selectCharacterById = async (id: number) => {
  const result = await db
    .select({
      character: {
        ...characters,
        basicStats: characterBasicStats,
      },
    })
    .from(characters)
    .innerJoin(characterBasicStats, eq(characterBasicStats.characterId, characters.id))
    .where(eq(characters.id, id));

  return result.length !== 1 ? null : result[0];
};

export const selectCharacterInfo = async (characterId: number) => {
  const result = await db
    .select({
      userId: characters.userId,
      campaignId: charactersToCampaigns.campaignId,
    })
    .from(characters)
    .leftJoin(charactersToCampaigns, eq(charactersToCampaigns.characterId, characters.id))
    .where(eq(characters.id, characterId));

  return result[0] ?? null;
};

export const selectAllCharactersInCampaign = async (campaignId: number) => {
  const result = await db
    .select({
      character: {
        ...characters,
        basicStats: characterBasicStats,
        playerName: user.name,
        playerImage: user.image,
      },
    })
    .from(characters)
    .innerJoin(
      charactersToCampaigns,
      eq(charactersToCampaigns.characterId, characters.id)
    )
    .innerJoin(characterBasicStats, eq(characterBasicStats.characterId, characters.id))
    .leftJoin(user, eq(user.id, characters.userId))
    .where(eq(charactersToCampaigns.campaignId, campaignId));
  return result.map(r => r.character);
};

export const selectAllCharactersByPlayer = async (userId: string) => {
  const result = await db
    .select({
      character: {
        ...characters,
        campaign: campaigns.title,
        campaignId: campaigns.id,
      },
    })
    .from(characters)
    .innerJoin(
      charactersToCampaigns,
      eq(charactersToCampaigns.characterId, characters.id)
    )
    .innerJoin(campaigns, eq(charactersToCampaigns.campaignId, campaigns.id))
    .where(eq(characters.userId, userId));

  return result;
};

export const selectCharactersByPlayerAndCampaignId = async (
  userId: string,
  campaignId: number
) => {
  const charactersWithStats = await db
    .select({
      character: {
        ...characters,
        basicStats: characterBasicStats,
      },
    })
    .from(characters)
    .innerJoin(
      charactersToCampaigns,
      eq(charactersToCampaigns.characterId, characters.id)
    )
    .innerJoin(characterBasicStats, eq(characterBasicStats.characterId, characters.id))
    .where(
      and(eq(charactersToCampaigns.campaignId, campaignId), eq(characters.userId, userId))
    );

  return charactersWithStats;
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

export const deleteCharacterById = async (id: number, userId: string) => {
  const deleted = await db
    .delete(characters)
    .where(and(eq(characters.id, id), eq(characters.userId, userId)))
    .returning();

  return deleted;
};

export const getPlayerOfCharacterByCharacterId = async (id: number) => {
  const character = await db
    .select({ player: characters.userId })
    .from(characters)
    .where(eq(characters.id, id))
    .limit(1);

  return character;
};

export const getCharacterNameById = async (id: number) => {
  const name = await db
    .select({ name: characters.name })
    .from(characters)
    .where(eq(characters.id, id))
    .limit(1);

  return name[0].name;
};
