import type { Response, Request } from 'express';
import { StatusCodes } from 'http-status-codes';
import z from 'zod';
import { getAllAbilitiesByAbilityType } from '../../db/queries/abilityQueries';
import { getInitialStatsForRace } from '../../db/queries/characterCreationQueries';
import { rollD20 } from '../../utils/dice';
import {
  generalDataValidationRequestSchema,
  mainAbilitiesCharacterRequestSchema,
  MainAbilitiesCharacterResponse,
} from '@shared/index';
import { isGeneralCharacterDataValid } from './characterCreationService';

export const getAbilitiesForCharacter = async (req: Request, res: Response) => {
  try {
    const selectedRace = req.params.race;

    const { success, data, error } =
      mainAbilitiesCharacterRequestSchema.safeParse(selectedRace);
    if (!success) {
      req.log.error(
        `Invalid Arguments for request /character-create/abilities: ${req.body} | ${z.prettifyError(error)}`
      );
      res.status(StatusCodes.BAD_REQUEST).send(`Invalid Request Body`);
      return;
    }

    const mainAbilites = await getAllAbilitiesByAbilityType('main');
    const initialStats = await getInitialStatsForRace(data.race);
    if (initialStats == null)
      throw new Error(`No initial stats found for race ${data.race}`);

    const diceRolls = rollD20({ amount: 11 });

    res.status(StatusCodes.OK).send({
      main: mainAbilites.map(ability => ability.name),
      init: initialStats,
      rolls: diceRolls,
    } satisfies MainAbilitiesCharacterResponse);
  } catch (err) {
    req.log.error('Error creating character: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};

export const validateGeneralCharacterData = async (req: Request, res: Response) => {
  try {
    const { success, data, error } = generalDataValidationRequestSchema.safeParse(
      req.body
    );
    if (!success) {
      req.log.error(
        `Invalid Arguments for request /character-create/general-data: ${req.body} | ${z.prettifyError(error)}`
      );
      res.status(StatusCodes.BAD_REQUEST).send(`Invalid Request Body`);
      return;
    }

    const initialStats = await getInitialStatsForRace(data.race);
    if (initialStats == null)
      throw new Error(`No initial stats found for race ${data.race}`);

    res.status(StatusCodes.OK).json(isGeneralCharacterDataValid(data, initialStats));
  } catch (err) {
    req.log.error('Error validating general character data: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error' });
  }
};
