import type { Response, Request } from 'express';
import {
  selectAllCharacters,
  selectAllCharactersByPlayer,
  selectAllCharactersInCampaign,
  selectCharacterById,
  deleteCharacterById,
} from '../../db/queries/characterQueries';

export const getAllCharacter = async (_req: Request, res: Response) => {
  try {
    const data = await selectAllCharacters();
    res.json(data);
  }catch(err) {
    _req.log.error('Error fetching all characters: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
  
};

export const getCharacterById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const data = await selectCharacterById(Number(id));
    if (data == null) {
      res.status(404).json({ error: 'Character not found' });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching character by ID: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};

export const getAllCharactersInCampaign = async (req: Request, res: Response) => {
  try {
    const campaignId = req.params.campaignId;
    const data = await selectAllCharactersInCampaign(Number(campaignId));

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching characters in campaign: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getAllCharactersByPlayer = async (req: Request, res: Response) => {
  try {
    const player = req.params.player;
    const result = await selectAllCharactersByPlayer(String(player));
    res.json(result);
  } catch (err) {
    req.log.error('Error fetching characters by player: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteCharacter = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const deleted = await deleteCharacterById(Number(id));
    if(deleted.length === 0 ){
    throw new Error("Character was not deleted");
  }
  }catch(err) {
        req.log.error('Error deleting character by id: ' + (err as Error).message);
        res.status(500).json({ error: 'Internal Server Error' });
  }
}