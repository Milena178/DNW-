import type { Response, Request } from 'express';
import {
  selectAllCampaigns,
  selectCampaignById,
  selectCampaignsByUserId,
  selectArchivedCampaigns,
  selectArchivedCampaignsByUserId,
  checkUserInCampaign,
  insertPlayerToCampaign,
  removeUserFromCampaign,
  getUserCampaignMembership,
  selectPlayersByCampaignId,
} from '../../db/queries/campaignQueries';
import { updateCampaignArchiveStatus } from '../../db/queries/campaignManageQueries';
import { StatusCodes } from 'http-status-codes';
import { validateJoinCampaignData } from '../../services/campaignService';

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

    const data = await selectCampaignById(
      id,
      req.user?.role !== 'admin' ? req.user?.id : undefined
    );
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

export const joinCampaign = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
      return;
    }

    const { campaignId } = req.body as { campaignId: unknown };

    const validation = validateJoinCampaignData(campaignId);
    if (!validation.valid) {
      res.status(StatusCodes.BAD_REQUEST).json({
        error: 'invalid data',
        msg: validation.message,
      });
      return;
    }

    const parsedCampaignId = Number(campaignId);

    const campaignExists = await selectCampaignById(parsedCampaignId);
    if (!campaignExists) {
      res.status(StatusCodes.NOT_FOUND).json({
        error: 'Campaign not found',
        msg: `Eine Kampagne mit dem Code ${parsedCampaignId} wurde nicht gefunden.`,
      });
      return;
    }

    const isAlreadyMember = await checkUserInCampaign(parsedCampaignId, user.id);
    if (isAlreadyMember) {
      res.status(StatusCodes.CONFLICT).json({
        error: 'Already a member',
        msg: 'Du nimmst an dieser Kampagne bereits teil.',
      });
      return;
    }

    const joinedCampaignRelation = await insertPlayerToCampaign(
      parsedCampaignId,
      user.id
    );

    // Rejoining should make the campaign visible in the active dashboard again.
    await updateCampaignArchiveStatus(parsedCampaignId, false);

    res.status(StatusCodes.OK).json({
      success: true,
      data: joinedCampaignRelation,
    });
  } catch (err) {
    req.log.error('Error joining campaign: ' + (err as Error).message);
    res.status(500).json({
      error: 'Internal server Error',
      msg: (err as Error).message,
    });
  }
};

export const leaveCampaign = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    const campaignId = Number(req.params.id);

    if (!user) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
      return;
    }

    if (!campaignId) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'invalid campaign id' });
      return;
    }

    const membership = await getUserCampaignMembership(campaignId, user.id);

    if (!membership) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'User is not in this campaign' });
      return;
    }

    if (membership.role === 'dm') {
      res.status(StatusCodes.FORBIDDEN).json({
        error: 'Forbidden',
        msg: 'Als Dungeon Master kannst du deine eigene Kampagne nicht verlassen. Du kannst sie stattdessen löschen oder archivieren.',
      });
      return;
    }

    const removedRelation = await removeUserFromCampaign(campaignId, user.id);

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Du hast die Kampagne erfolgreich verlassen.',
      data: removedRelation,
    });
  } catch (err) {
    req.log.error('Error leaving campaign: ' + (err as Error).message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: 'Internal server Error',
      msg: (err as Error).message,
    });
  }
};

export const getCampaignPlayers = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'invalid id' });
      return;
    }

    const players = await selectPlayersByCampaignId(id);
    res.json(players);
  } catch (err) {
    req.log.error('Error fetching campaign players: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal server Error', msg: (err as Error).message });
  }
};

export const kickPlayer = async (req: Request, res: Response) => {
  try {
    const dmUser = req.user;
    const campaignId = Number(req.params.id);
    const playerId = String(req.params.playerId);

    if (!dmUser) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
      return;
    }

    if (!campaignId || !playerId) {
      res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: 'invalid campaign id or player id' });
      return;
    }

    const dmMembership = await getUserCampaignMembership(campaignId, dmUser.id);
    if (!dmMembership || dmMembership.role !== 'dm') {
      res.status(StatusCodes.FORBIDDEN).json({
        error: 'Forbidden',
        msg: 'Nur der DM kann Spieler aus der Kampagne entfernen.',
      });
      return;
    }

    const targetMembership = await getUserCampaignMembership(campaignId, playerId);
    if (!targetMembership) {
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: 'Spieler ist nicht in der Kampagne.' });
      return;
    }

    if (playerId === dmUser.id) {
      res.status(StatusCodes.BAD_REQUEST).json({
        error: 'Bad Request',
        msg: 'Du kannst dich als DM nicht selbst kicken.',
      });
      return;
    }

    const removedRelation = await removeUserFromCampaign(campaignId, playerId);

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Spieler und sein Charakter wurden erfolgreich entfernt.',
      data: removedRelation,
    });
  } catch (err) {
    req.log.error('Error kicking player: ' + (err as Error).message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: 'Internal server Error',
      msg: (err as Error).message,
    });
  }
};
