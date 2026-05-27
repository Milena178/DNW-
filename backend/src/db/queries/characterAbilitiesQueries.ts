import {
  abilities,
  characterAbilities,
  CharacterAbilitiesInsertType,
} from '@shared/index';
import { db } from '..';
import { eq } from 'drizzle-orm';

export const insertCharacterAbility = async (
  characterAbility: CharacterAbilitiesInsertType
) => {
  const result = await db.insert(characterAbilities).values(characterAbility).returning();
  return result[0];
};

export const insertCharacterAbilities = async (
  characterAbilitiesData: CharacterAbilitiesInsertType[]
) => {
  const result = await db
    .insert(characterAbilities)
    .values(characterAbilitiesData)
    .returning();
  return result;
};

export const selectCharacterAbilitiesByCharacterId = async (characterId: number) => {
  const result = await db
    .select()
    .from(characterAbilities)
    .innerJoin(abilities, eq(abilities.id, characterAbilities.abilityId))
    .where(eq(characterAbilities.characterId, characterId));
  return result;
};
