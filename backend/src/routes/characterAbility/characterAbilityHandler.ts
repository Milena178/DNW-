import type { Response, Request } from 'express';
import {
  selectCharacterAbilitiesByCharacterId,
  updateCharacterAbilities,
} from '../../db/queries/characterAbilitiesQueries';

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

export const updateCharacterAbility = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { initialValue, increment, temporaryModifier, totalValue } = req.body;
    const result = await updateCharacterAbilities(
      id,
      initialValue,
      increment,
      temporaryModifier,
      totalValue
    );
    if (result == null) {
      res.status(404).json({ error: 'Character ability not found' });
      return;
    }
    res.json(result);
  } catch (err) {
    req.log.error('Error updating character ability: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
