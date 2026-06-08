import { getPlayerOfCharacterByCharacterId } from '../db/queries/characterQueries';

export const isUserOwnerOfCharacter = async (userId: string, characterId: number) => {
  try {
    const result = await getPlayerOfCharacterByCharacterId(characterId);

    return result[0].player === userId;
  } catch (err) {
    console.error(err);
    return false;
  }
};
