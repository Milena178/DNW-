import {
  charactersSelectSchema,
  type CharacterSelectType,
} from '@shared/db/schema/characters';
import { buildUrl } from './helper';
import {
  characterByCampaignIdAndPlayerNameResponseSchema,
  charactersWithPlayerSchema,
  myCharactersResponseSchema,
  type CharacterByCampaignIdAndPlayerNameResponseType,
  type CharacterWithPlayerType,
  type MyCharacterResponseType,
} from '@shared/index';
import type { AbilitiesType } from '../components/characterDetail/CharacterAttributesTable';

export async function fetchAllCharacters(): Promise<CharacterSelectType[] | null> {
  try {
    const response = await fetch(buildUrl('/character/all'));
    const data = await response.json();

    const parsedData = charactersSelectSchema.array().safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CharacterSelectType[];
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function fetchCharacterById(
  id: number
): Promise<CharacterSelectType | null> {
  try {
    const response = await fetch(buildUrl(`/character/${id}`));
    const data = await response.json();

    const parsedData = charactersSelectSchema.safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CharacterSelectType;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function fetchCharacterByCampaignId(
  campaignId: number
): Promise<CharacterWithPlayerType[]> {
  try {
    const response = await fetch(buildUrl(`/character/campaign/${campaignId}`));
    const data = await response.json();

    const parsedData = charactersWithPlayerSchema.array().safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data;
  } catch (err) {
    console.error(err);
    return [];
  }
}

export type CharacterWithBasicStatsType =
  CharacterByCampaignIdAndPlayerNameResponseType[number]['character'];

export async function fetchCharacterByCampaignIdAndPlayerName(
  campainId: string
): Promise<{
  character: CharacterByCampaignIdAndPlayerNameResponseType[number]['character'];
  characterAbilities: AbilitiesType;
} | null> {
  try {
    const response = await fetch(
      buildUrl(`/character/campaign/${campainId}/for-player`),
      {
        method: 'GET',
        credentials: 'include',
      }
    );
    const data = await response.json();

    const parsedData = characterByCampaignIdAndPlayerNameResponseSchema.safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    if (parsedData.data.length === 0) {
      return null;
    }

    // todo: for now return first hit, later filter for not dead character
    const characterData = parsedData
      .data[0] as CharacterByCampaignIdAndPlayerNameResponseType[number];

    return {
      character: characterData.character,
      characterAbilities: characterData.characterAbilities,
    };
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function fetchMyCharacters(): Promise<MyCharacterResponseType[]> {
  try {
    const response = await fetch(buildUrl('/character/player'), {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Fehler beim Laden deiner Charaktere');
    }

    const data = await response.json();

    const parsedData = myCharactersResponseSchema.array().safeParse(data);
    if (!parsedData.success) {
      console.error(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data;
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function fetchCharacterDetailById(characterId: number): Promise<{
  character: CharacterByCampaignIdAndPlayerNameResponseType[number]['character'];
  characterAbilities: AbilitiesType;
} | null> {
  try {
    const response = await fetch(buildUrl(`/character/${characterId}/detail`), {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.msg ?? 'Charakter konnte nicht geladen werden');
    }

    const data = await response.json();
    const parsedData =
      characterByCampaignIdAndPlayerNameResponseSchema.element.safeParse(data);

    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return {
      character: parsedData.data.character,
      characterAbilities: parsedData.data.characterAbilities,
    };
  } catch (err) {
    console.error(err);
    return null;
  }
}
