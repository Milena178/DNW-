import type { Response, Request } from 'express';
import { selectAllCampaigns, selectCampaignById } from '../../db/queries/campaignQueries';
import { StatusCodes } from 'http-status-codes';

export const getAllCampaigns = async (_req: Request, res: Response) => {
  const data = await selectAllCampaigns();
  res.json(data);
};

export const getCampaignById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: 'invalid id', msg: `${id} is not a valid ID` });
      return;
    }

    const data = await selectCampaignById(id);
    if (data == null) {
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: 'Campaign not found', msg: `Campaign with id ${id} not found` });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching campaign by ID: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal server Error', msg: (err as Error).message });
  }
};
