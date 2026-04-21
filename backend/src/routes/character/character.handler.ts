import type { Response, Request } from 'express';

export const getAllCharacter = (_req: Request, res: Response) => {
  res.send('Get all characters');
};

export const getCharacterById = (req: Request, res: Response) => {
  res.send(`Get character with id ${req.params.id}`);
};

export const getAllCharactersInCampaign = (req: Request, res: Response) => {
  res.send(`Get all characters in campaign with id ${req.params.campaignId}`);
};

export const getAllCharactersByPlayer = (req: Request, res: Response) => {
  res.send(`Get all characters by player ${req.params.player}`);
};
