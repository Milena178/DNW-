import {
  charactersSelectSchema,
  type CharacterSelectType,
} from '@shared/db/schema/characters';
import { buildUrl } from './helper';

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
): Promise<CharacterSelectType[]> {
  try {
    const response = await fetch(buildUrl(`/character/campaign/${campaignId}`));
    const data = await response.json();

    const parsedData = charactersSelectSchema.array().safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CharacterSelectType[];
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function fetchCharacterByCampaignIdAndPlayerName(
  campainId: string,
  playerName: string
) {
  try {
    const response = await fetch(
      buildUrl(`/character/campaign/${campainId}/player/${playerName}`)
    );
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
