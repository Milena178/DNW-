import {
  characterAbilitiesSelectSchema,
  type CharacterAbilitiesSelectType,
} from '@shared/index';
import { buildUrl } from './helper';

export const fetchCharacterAbilitiesByCharacterId = async (characterId: number) => {
  try {
    const response = await fetch(buildUrl(`/character-ability/${characterId}`));
    const data = await response.json();

    const parsedData = characterAbilitiesSelectSchema.safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CharacterAbilitiesSelectType;
  } catch (err) {
    console.error(err);
    return null;
  }
};
