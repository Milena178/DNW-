import {
  abilities,
  AbilityTypeEnumType,
  characterAbilities,
  CharacterAbilitiesInsertType,
  CharacterAbilitiesSelectType,
} from '@shared/index';
import { db } from '..';
import { eq, getTableColumns, inArray } from 'drizzle-orm';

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
    .select({
      character_abilities: getTableColumns(characterAbilities),
      abilities: {
        name: abilities.name,
        abilityType: abilities.abilityType,
        parentAbility: abilities.parentAbility,
      },
    })
    .from(characterAbilities)
    .innerJoin(abilities, eq(abilities.id, characterAbilities.abilityId))
    .where(eq(characterAbilities.characterId, characterId));
  return result;
};

type CharacterAbiltiesReturnType = {
  ability: CharacterAbilitiesSelectType & {
    abilityName: string;
    abilityType: AbilityTypeEnumType;
    parentAbility: string | null;
  };
};

export const selectCharacterAbiltiesForMultipleCharacterIds = async (
  characterIds: number[]
) => {
  const result = await db
    .select({
      ability: {
        ...characterAbilities,
        abilityName: abilities.name,
        abilityType: abilities.abilityType,
        parentAbility: abilities.parentAbility,
      },
    })
    .from(characterAbilities)
    .innerJoin(abilities, eq(abilities.id, characterAbilities.abilityId))
    .where(inArray(characterAbilities.characterId, characterIds));

  return result as unknown as CharacterAbiltiesReturnType[];
};

export const updateCharacterAbilities = async (
  id: number,
  initialValue: number,
  increment: number,
  temporaryModifier: number,
  totalValue: number
) => {
  const result = await db
    .update(characterAbilities)
    .set({ initialValue, increment, temporaryModifier, totalValue })
    .where(eq(characterAbilities.id, id))
    .returning();
  return result[0];
};
