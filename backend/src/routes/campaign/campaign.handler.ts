import type { Response, Request } from 'express';
import { selectAllCampaigns, selectCampaignById } from '../../db/queries/campaignQueries';

export const getAllCampaigns = async (_req: Request, res: Response) => {
  const data = await selectAllCampaigns();
  res.json(data);
};

export const getCampaignById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Missing id" });
  }
  
  const data = await selectCampaignById(id);
  res.json(data);
  
};
