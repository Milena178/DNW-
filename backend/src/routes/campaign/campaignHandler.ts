import type { Response, Request } from 'express';
import {
  selectAllCampaigns,
  selectCampaignById,
  selectCampaignsByUserId,
  selectArchivedCampaigns,
  selectArchivedCampaignsByUserId,
  updateCampaignArchiveStatus,
  deleteCampaignById,
  insertCampaignWithDM,
} from '../../db/queries/campaignQueries';
import { StatusCodes } from 'http-status-codes';
import { campaignInsertSchema } from '@shared/index';

export const getAllCampaigns = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
      return;
    }

    const data =
      user.role === 'admin'
        ? await selectAllCampaigns()
        : await selectCampaignsByUserId(user.id);

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching campaigns: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal server Error', msg: (err as Error).message });
  }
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

export const getArchivedCampaigns = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    if (!user) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
      return;
    }
    const data =
      user.role === 'admin'
        ? await selectArchivedCampaigns()
        : await selectArchivedCampaignsByUserId(user.id);
    res.json(data);
  } catch (err) {
    req.log.error('Error fetching archived campaigns: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal server Error', msg: (err as Error).message });
  }
};

export const patchCampaignArchiveStatus = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'invalid id' });
      return;
    }
    const { isArchived } = req.body as { isArchived: boolean };
    const data = await updateCampaignArchiveStatus(id, isArchived);
    if (!data) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Campaign not found' });
      return;
    }
    res.json(data);
  } catch (err) {
    req.log.error('Error updating archive status: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal server Error', msg: (err as Error).message });
  }
};

export const deleteCampaign = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!id) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'invalid id' });
      return;
    }

    const data = await deleteCampaignById(id);

    if (!data) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Campaign not found' });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error deleting campaign: ' + (err as Error).message);
    res.status(500).json({
      error: 'Internal server Error',
      msg: (err as Error).message,
    });
  }
};

const createCampaignRequestSchema = campaignInsertSchema.pick({
  title: true,
  description: true,
});

export const createCampaign = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
      return;
    }

    const { success, data } = createCampaignRequestSchema.safeParse(req.body);

    if (!success) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid Request Body' });
      return;
    }

    const createdCampaign = await insertCampaignWithDM(data, user.id);

    res.status(StatusCodes.CREATED).json(createdCampaign);
  } catch (err) {
    req.log.error('Error creating campaign: ' + (err as Error).message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: 'Internal server Error',
      msg: (err as Error).message,
    });
  }
};
