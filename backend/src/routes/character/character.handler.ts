import type { Response, Request } from 'express';
import {
  selectAllCharacters,
  selectAllCharactersByPlayer,
  selectAllCharactersInCampaign,
  selectCharacterById,
} from '../../db/queries/characterQueries';

export const getAllCharacter = async (_req: Request, res: Response) => {
  const data = await selectAllCharacters();
  res.json(data);
};

export const getCharacterById = async (req: Request, res: Response) => {
  const id = req.params.id;

  const data = await selectCharacterById(Number(id));
  res.json(data);
};

export const getAllCharactersInCampaign = async (req: Request, res: Response) => {
  const campaignId = req.params.campaignId;

  const data = await selectAllCharactersInCampaign(Number(campaignId));
  res.json(data);
};

export const getAllCharactersByPlayer = async (req: Request, res: Response) => {
  const player = req.params.player;

  const result = await selectAllCharactersByPlayer(String(player));
  res.json(result);
};
