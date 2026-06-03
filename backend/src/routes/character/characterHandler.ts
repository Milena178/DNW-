import type { Response, Request } from 'express';
import {
  selectAllCharacters,
  selectAllCharactersByPlayer,
  selectAllCharactersInCampaign,
  selectCharacterById,
  insertCharacter,
  deleteCharacterById,
  updateCharacterById,
  selectCharactersByPlayerAndCampaignId,
} from '../../db/queries/characterQueries';
import {
  charactersInsertSchema,
  charactersUpdateSchema,
} from '@shared/db/schema/characters';
import { ZodError } from 'zod';
import { StatusCodes } from 'http-status-codes';
import { selectCharacterAbiltiesForMultipleCharacterIds } from '../../db/queries/characterAbilitiesQueries';
import { createAbilityDataForTables } from '../characterAbility/characterAbilityService';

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
      return charactersWithStats.map(cws => ({
        ...cws,
        characterAbilities: [],
      }));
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

export const createCharacter = async (req: Request, res: Response) => {
  try {
    const character = charactersInsertSchema.parse(req.body);
    const result = await insertCharacter(character);
    res.status(StatusCodes.CREATED).send(result);
  } catch (err) {
    if (err instanceof ZodError) {
      res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: 'Invalid input', details: (err as ZodError).message });
      return;
    }
    req.log.error('Error creating character: ' + (err as Error).message);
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
    res.status(StatusCodes.NO_CONTENT).send();
  } catch (err) {
    req.log.error('Error deleting character by id: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};
