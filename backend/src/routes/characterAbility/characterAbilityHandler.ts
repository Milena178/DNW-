import type { Response, Request } from 'express';
import { selectCharacterAbilitiesByCharacterId } from '../../db/queries/characterAbilitiesQueries';

export const getCharacterAbilitiesByCharacterId = async (req: Request, res: Response) => {
  try {
    const characterId = Number(req.params.id);
    const data = await selectCharacterAbilitiesByCharacterId(characterId);
    res.json(data);
  } catch (err) {
    req.log.error(
      'Error fetching charactera abilities by character id' + (err as Error).message
    );
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
