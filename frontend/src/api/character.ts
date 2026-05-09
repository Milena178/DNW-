import {
  charactersSelectSchema,
  type CharacterSelectType,
} from '@shared/db/schema/characters';

export async function fetchAllCharacters(): Promise<CharacterSelectType[] | null> {
  try {
    const apiUrl = import.meta.env.VITE_API_URL_V1 || 'http://localhost:3000/api/v1';
    const response = await fetch(`${apiUrl}/character/all`);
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
    const apiUrl = import.meta.env.VITE_API_URL_V1 || 'http://localhost:3000/api/v1';
    const response = await fetch(`${apiUrl}/character/${id}`);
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
    const apiUrl = import.meta.env.VITE_API_URL_V1 || 'http://localhost:3000/api/v1';
    const response = await fetch(`${apiUrl}/character/campaign/${campaignId}`);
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
