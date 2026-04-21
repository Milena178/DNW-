import type { Response, Request } from 'express';

export const getAllCampaigns = (_req: Request, res: Response) => {
  res.send('Get all campaigns');
};

export const getCampaignById = (req: Request, res: Response) => {
  res.send(`Get campaign with id ${req.params.id}`);
};
