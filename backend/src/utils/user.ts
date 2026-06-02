import { getPlayerOfCharacterByCharacterId } from '../db/queries/characterQueries';

export const isUserOwnerOfCharacter = async (username: string, characterId: number) => {
  try {
    const result = await getPlayerOfCharacterByCharacterId(characterId);

    return result[0].player === username;
  } catch (err) {
    console.error(err);
    return false;
  }
};
