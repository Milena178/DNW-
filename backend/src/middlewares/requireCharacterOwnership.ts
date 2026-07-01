import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { selectCharacterInfo } from '../db/queries/characterQueries';
import { getUserCampaignMembership } from '../db/queries/campaignQueries';

export const requireCharacterOwnership = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    res.status(StatusCodes.UNAUTHORIZED).json({ error: 'Not authenticated' });
    return;
  }
  const characterId = Number(req.params.characterId);

  if (isNaN(characterId)) {
    res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid character ID' });
    return;
  }

  const info = await selectCharacterInfo(characterId);

  if (!info) {
    res.status(StatusCodes.NOT_FOUND).json({ error: 'Character not found' });
    return;
  }

  if (info.userId === req.user.id) {
    next();
    return;
  }

  if (info.campaignId) {
    const membership = await getUserCampaignMembership(info.campaignId, req.user.id);
    if (membership?.role === 'dm') {
      next();
      return;
    }
  }

  res.status(StatusCodes.FORBIDDEN).json({ error: 'Not authorized for this character' });
};
