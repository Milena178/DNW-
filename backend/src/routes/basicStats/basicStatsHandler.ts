import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import z from 'zod';
import { isUserOwnerOfCharacter } from '../../utils/user';
import { updateBasicStatField } from '../../db/queries/basicStatsQueries';
import { createNewAuditLog } from '../../services/auditLogsService';
import { buildAuditMessage, getGermanLabel } from '@shared/index';
import { getCharacterNameById } from '../../db/queries/characterQueries';

const basicStatsUpdateSchema = z.object({
  characterId: z.number(),
  type: z.enum(['increment', 'decrement']),
  amount: z.number().gt(0),
});

const createStatsHandler = (statType: 'health' | 'mana' | 'focus' | 'anger') => {
  return async (req: Request, res: Response) => {
    try {
      const user = req.user;
      if (!user) {
        res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
        return;
      }

      const data = basicStatsUpdateSchema.parse(req.body);
      const isUserOwner = await isUserOwnerOfCharacter(user.id, data.characterId);
      if (!isUserOwner) {
        res
          .status(StatusCodes.UNAUTHORIZED)
          .json({ error: 'You only can change your own characters' });
        return;
      }

      const result = await updateBasicStatField(
        data.characterId,
        statType,
        data.amount,
        data.type
      );

      const newValue = result[0][`${statType}Currently`];
      const oldValue =
        data.type === 'increment' ? newValue - data.amount : newValue + data.amount;

      await createNewAuditLog('BASIC_STAT_CHANGED', {
        userId: user.id,
        entityType: 'BASIC_STAT',
        entityId: result[0].id,
        characterId: result[0].characterId,
        description: buildAuditMessage('BASIC_STAT_CHANGED', {
          stat: getGermanLabel(statType),
          characterName: await getCharacterNameById(result[0].characterId),
          oldValue,
          newValue,
        }),
        changes: {
          value: statType,
          oldValue,
          newValue,
        },
      });

      res.status(StatusCodes.OK).json(result[0]);
    } catch (err) {
      req.log.error(`Error updating ${statType} stats: ` + (err as Error).message);
      res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ error: 'Internal server Error', msg: (err as Error).message });
    }
  };
};

export const putHealthStats = createStatsHandler('health');
export const putManaStats = createStatsHandler('mana');
export const putFocusStats = createStatsHandler('focus');
export const putAngerStats = createStatsHandler('anger');
