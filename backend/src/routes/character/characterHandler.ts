import type { Response, Request } from 'express';
import {
  selectAllCharacters,
  selectAllCharactersByPlayer,
  selectAllCharactersInCampaign,
  selectCharacterById,
  deleteCharacterById,
  updateCharacterById,
  selectCharactersByPlayerAndCampaignId,
  selectCharacterInfo,
} from '../../db/queries/characterQueries';
import { charactersUpdateSchema } from '@shared/db/schema/characters';
import { StatusCodes } from 'http-status-codes';
import { selectCharacterAbiltiesForMultipleCharacterIds } from '../../db/queries/characterAbilitiesQueries';
import { createAbilityDataForTables } from '../../services/characterAbilityService';
import { createNewAuditLog } from '../../services/auditLogsService';
import { buildAuditMessage } from '@shared/index';
import { getUserCampaignMembership } from '../../db/queries/campaignQueries';

export const getAllCharacter = async (_req: Request, res: Response) => {
  try {
    const data = await selectAllCharacters();
    res.json(data);
  } catch (err) {
    _req.log.error('Error fetching all characters: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};

export const getFullCharacterById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const data = await selectCharacterById(Number(id));
    if (data == null) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Character not found' });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching character by ID: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};

export const getAllCharactersInCampaign = async (req: Request, res: Response) => {
  try {
    // converting to number to check for invalid id's
    const campaignId = Number(req.params.campaignId);

    if (isNaN(campaignId)) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid campaign ID' });
      return;
    }

    const data = await selectAllCharactersInCampaign(Number(campaignId));
    if (data.length === 0) {
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: 'No characters found for this campaign' });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching characters in campaign: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const getAllCharactersByPlayer = async (req: Request, res: Response) => {
  try {
    const player = req.user;
    if (!player) {
      req.log.error('No User is logged in');
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'Unauthorized' });
      return;
    }

    const result = await selectAllCharactersByPlayer(player.id);
    res.json(result);
  } catch (err) {
    req.log.error('Error fetching characters by player: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const getCharactersByPlayerInCampaign = async (req: Request, res: Response) => {
  try {
    const player = req.user;
    if (!player) {
      req.log.error('No User is logged in');
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'Unauthorized' });
      return;
    }

    const campaignId = Number(req.params.campaignId);
    const userId = player.id;

    const charactersWithStats = await selectCharactersByPlayerAndCampaignId(
      userId,
      campaignId
    );
    const characterIds = charactersWithStats.map(character => character.character.id);

    if (characterIds.length === 0) {
      res.json(
        charactersWithStats.map(cws => ({
          ...cws,
          characterAbilities: [],
        }))
      );
      return;
    }

    const characterAbilitiesWithNames =
      await selectCharacterAbiltiesForMultipleCharacterIds(characterIds);

    const sortedData = charactersWithStats.map(character => {
      const abilitiesForCharacter = characterAbilitiesWithNames
        .filter(ab => ab.ability.characterId === character.character.id)
        .map(ab => ab.ability);

      return {
        character: character.character,
        characterAbilities: createAbilityDataForTables(abilitiesForCharacter),
      };
    });

    res.json(sortedData);
  } catch (err) {
    req.log.error(
      'Error fetching characters by player for campaing' + (err as Error).message
    );
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const updateCharacter = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (id === 'all') {
      res.set('Allow', 'GET');
      res.sendStatus(StatusCodes.METHOD_NOT_ALLOWED);
      return;
    }

    const body = charactersUpdateSchema.parse(req.body);
    const result = await updateCharacterById(Number(id), body);
    res.send(result);
  } catch (err) {
    req.log.error('Error updating character: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const deleteCharacter = async (req: Request, res: Response) => {
  try {
    const player = req.user;
    if (!player) {
      req.log.error('No User is logged in');
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'Unauthorized' });
      return;
    }

    const id = req.params.id;

    const deleted = await deleteCharacterById(Number(id), player.id);
    if (deleted.length === 0) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Character not found' });
      return;
    }

    await createNewAuditLog('CHARACTER_DELETED', {
      userId: player.id,
      characterId: Number(id),
      entityType: 'CHARACTER',
      entityId: Number(id),
      description: buildAuditMessage('CHARACTER_DELETED', {
        characterName: deleted[0].name,
        userName: player.name,
      }),
      changes: deleted[0],
    });

    res.status(StatusCodes.NO_CONTENT).send();
  } catch (err) {
    req.log.error('Error deleting character by id: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const getCharacterDetailById = async (req: Request, res: Response) => {
  try {
    const requester = req.user;
    if (!requester) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'Unauthorized' });
      return;
    }

    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid character id' });
      return;
    }

    const info = await selectCharacterInfo(id);
    if (!info) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Character not found' });
      return;
    }

    const isOwner = info.userId === requester.id;
    let isDM = false;

    if (!isOwner && info.campaignId != null) {
      const membership = await getUserCampaignMembership(info.campaignId, requester.id);
      isDM = membership?.role === 'dm';
    }

    if (!isOwner && !isDM) {
      res.status(StatusCodes.FORBIDDEN).json({
        error: 'Forbidden',
        msg: 'Du hast keine Berechtigung, diesen Charakter einzusehen.',
      });
      return;
    }

    const data = await selectCharacterById(id);
    if (!data) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Character not found' });
      return;
    }

    const abilitiesRaw = await selectCharacterAbiltiesForMultipleCharacterIds([id]);
    const abilities = createAbilityDataForTables(
      abilitiesRaw.filter(a => a.ability.characterId === id).map(a => a.ability)
    );

    res.json({
      character: data.character,
      characterAbilities: abilities,
    });
  } catch (err) {
    req.log.error('Error fetching character detail: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};
