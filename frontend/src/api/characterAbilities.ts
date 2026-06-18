import {
  characterAbilitiesByCharacterIdResponseSchema,
  type CharacterAbilitiesByCharacterIdResponseType,
} from '@shared/index';
import type { AbilitiesType } from '../components/characterDetail/CharacterAttributesTable';
import { buildUrl } from './helper';

export const sortAbilitiesIntoHierarchy = (
  data: CharacterAbilitiesByCharacterIdResponseType
): AbilitiesType => {
  const abilityMap = new Map<
    string,
    CharacterAbilitiesByCharacterIdResponseType[number] & {
      subAbilities: CharacterAbilitiesByCharacterIdResponseType;
    }
  >();

  data.forEach(item => {
    abilityMap.set(item.abilities.name, { ...item, subAbilities: [] });
  });

  const mainAbilities: AbilitiesType = [];

  data.forEach(item => {
    const { abilities, character_abilities } = item;
    console.log('character_abilities.id:', character_abilities.id);

    if (abilities.abilityType === 'main') {
      const ability: (typeof mainAbilities)[number] = {
        id: character_abilities.id,
        name: abilities.name,
        stats: {
          start: character_abilities.initialValue,
          increase: character_abilities.increment,
          temporary: character_abilities.temporaryModifier,
        },
        subAbilities: [],
      };

      const subAbilities = data
        .filter(item => item.abilities.parentAbility === abilities.name)
        .map(subItem => ({
          id: subItem.character_abilities.id,
          name: subItem.abilities.name,
          stats: {
            start: subItem.character_abilities.initialValue,
            increase: subItem.character_abilities.increment,
            temporary: subItem.character_abilities.temporaryModifier,
          },
          subAbilities: [],
        }));

      if (subAbilities.length > 0) {
        ability.subAbilities = subAbilities;
      }

      mainAbilities.push(ability);
    }
  });

  return mainAbilities;
};

export const fetchCharacterAbilitiesByCharacterId = async (
  characterId: number
): Promise<AbilitiesType | null> => {
  try {
    const response = await fetch(buildUrl(`/character-ability/${characterId}`));
    const data = await response.json();

    const parsedData = characterAbilitiesByCharacterIdResponseSchema.safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    const result: AbilitiesType = sortAbilitiesIntoHierarchy(parsedData.data);
    return result;
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const updateCharacterAbility = async (
  id: number,
  initialValue: number,
  increment: number,
  temporaryModifier: number,
  totalValue: number
) => {
  try {
    console.log('Calling PATCH:', buildUrl(`/character-ability/${id}`));
    console.log('Body:', { initialValue, increment, temporaryModifier, totalValue });
    const response = await fetch(buildUrl(`/character-ability/${id}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initialValue, increment, temporaryModifier, totalValue }),
    });
    console.log('Response status:', response.status);
  } catch (err) {
    console.error('Error updating character ability:', err);
  }
};
