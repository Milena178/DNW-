import type { Response, Request } from 'express';
import {
  selectAllCharacters,
  selectAllCharactersByPlayer,
  selectAllCharactersInCampaign,
  selectCharacterById,
} from '../../db/queries/characterQueries';
import { getAbilitiesForCharacterRequestSchema } from './types';
import z from 'zod';
import { StatusCodes } from 'http-status-codes';
import { getAllAbilitiesByAbilityType } from '../../db/queries/abilityQueries';
import { getInitialStatsForRace } from '../../db/queries/characterCreationQueries';
import { rollD20 } from '../../utils/dice';

export const getAllCharacter = async (_req: Request, res: Response) => {
  const data = await selectAllCharacters();
  res.json(data);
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
    const campaignId = req.params.campaignId;
    const data = await selectAllCharactersInCampaign(Number(campaignId));

    res.json(data);
  } catch (err) {
    req.log.error('Error fetching characters in campaign: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getAllCharactersByPlayer = async (req: Request, res: Response) => {
  const player = req.params.player;

  const result = await selectAllCharactersByPlayer(String(player));
  res.json(result);
};

export const getAbilitiesForCharacter = async (req: Request, res: Response) => {
  try {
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
