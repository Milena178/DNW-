import type { Response, Request } from 'express';
import { selectAllCampaigns } from '../../db/queries/campaignQueries';

export const getAllCampaigns = async (_req: Request, res: Response) => {
  const data = await selectAllCampaigns();
  res.json(data);
};

export const getCampaignById = (req: Request, res: Response) => {
  res.send(`Get campaign with id ${req.params.id}`);
};
