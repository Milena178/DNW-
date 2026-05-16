import type { Response, Request } from 'express';
import {
  selectAllCharacters,
  selectAllCharactersByPlayer,
  selectAllCharactersInCampaign,
  selectCharacterById,
  insertCharacter,
  deleteCharacterById,
  updateCharacterById,
} from '../../db/queries/characterQueries';
import { getAbilitiesForCharacterRequestSchema } from './types';
import { StatusCodes } from 'http-status-codes';
import { getAllAbilitiesByAbilityType } from '../../db/queries/abilityQueries';
import { getInitialStatsForRace } from '../../db/queries/characterCreationQueries';
import { rollD20 } from '../../utils/dice';
import {
  charactersInsertSchema,
  charactersUpdateSchema,
} from '@shared/db/schema/characters';
import z, { ZodError } from 'zod';

export const getAllCharacter = async (_req: Request, res: Response) => {
  try {
    const data = await selectAllCharacters();
    res.json(data);
  } catch (err) {
    _req.log.error('Error fetching all characters: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};

export const getCharacterById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const data = await selectCharacterById(Number(id));
    if (data == null) {
      res.status(404).json({ error: 'Character not found' });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching character by ID: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};

export const getAllCharactersInCampaign = async (req: Request, res: Response) => {
  try {
    // converting to number to check for invalid id's
    const campaignId = Number(req.params.campaignId);

    if (isNaN(campaignId)) {
      res.status(400).json({ error: 'Invalid campaign ID' });
      return;
    }

    const data = await selectAllCharactersInCampaign(Number(campaignId));
    if (data.length === 0) {
      res.status(404).json({ error: 'No characters found for this campaign' });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching characters in campaign: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getAllCharactersByPlayer = async (req: Request, res: Response) => {
  try {
    const player = req.params.player;
    const result = await selectAllCharactersByPlayer(String(player));
    res.json(result);
  } catch (err) {
    req.log.error('Error fetching characters by player: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createCharacter = async (req: Request, res: Response) => {
  try {
    const character = charactersInsertSchema.parse(req.body);
    const result = await insertCharacter(character);
    res.status(201).send(result);
  } catch (err) {
    if (err instanceof ZodError) {
      res
        .status(400)
        .json({ error: 'Invalid input', details: (err as ZodError).message });
      return;
    }
    req.log.error('Error creating character: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateCharacter = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (id === 'all') {
      res.set('Allow', 'GET');
      res.sendStatus(405);
      return;
    }
    const body = charactersUpdateSchema.parse(req.body);
    const result = await updateCharacterById(Number(id), body);
    res.send(result);
  } catch (err) {
    req.log.error('Error updating character: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteCharacter = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const player = req.params.player;

    const deleted = await deleteCharacterById(Number(id), String(player));
    if (deleted.length === 0) {
      res.status(404).json({ error: 'Character not found' });
      return;
    }
    res.status(204).send();
  } catch (err) {
    req.log.error('Error deleting character by id: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getAbilitiesForCharacter = async (req: Request, res: Response) => {
  try {
    console.log('BODY_________________', req.body);

    const { success, data, error } = getAbilitiesForCharacterRequestSchema.safeParse(
      req.body
    );
    if (!success) {
      req.log.error(
        `Invalid Arguments for request /character/create/abilities: ${req.body} | ${z.prettifyError(error)}`
      );
      res.status(StatusCodes.BAD_REQUEST).send(`Invalid Request Body`);
      return;
    }

    const mainAbilites = await getAllAbilitiesByAbilityType('main');
    const initialStats = await getInitialStatsForRace(data.race);

    const diceRolls = rollD20({ amount: 11 });

    res.status(StatusCodes.OK).send({
      main: mainAbilites.map(ability => ability.name),
      init: initialStats,
      rolls: diceRolls,
    });
  } catch (err) {
    req.log.error('Error creating character: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};
