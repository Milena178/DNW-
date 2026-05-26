import type { Response, Request } from 'express';
import { StatusCodes } from 'http-status-codes';
import z from 'zod';
import {
  getAllAbilitiesByAbilityType,
  getAbilityByName,
} from '../../db/queries/abilityQueries';
import { getInitialStatsForRace } from '../../db/queries/characterCreationQueries';
import { insertCharacter } from '../../db/queries/characterQueries';
import { insertCharacterAbilities } from '../../db/queries/characterAbilitiesQueries';
import { rollD20 } from '../../utils/dice';
import {
  createCharacterRequestSchema,
  generalDataValidationRequestSchema,
  mainAbilitiesCharacterRequestSchema,
  MainAbilitiesCharacterResponse,
  CharacterInsertType,
  CharacterAbilitiesInsertType,
} from '@shared/index';
import { isGeneralCharacterDataValid } from './characterCreationService';

export const getAbilitiesForCharacter = async (req: Request, res: Response) => {
  try {
    const { success, data, error } = mainAbilitiesCharacterRequestSchema.safeParse(
      req.query
    );
    if (!success) {
      req.log.error(
        `Invalid Arguments for request /character-create/abilities: ${req.body} | ${z.prettifyError(error)}`
      );
      res.status(StatusCodes.BAD_REQUEST).send(`Invalid Request Body`);
      return;
    }

    const mainAbilites = await getAllAbilitiesByAbilityType('main');

    const standardSubAbilities = await getAllAbilitiesByAbilityType('standard');
    const sortSubAbilities = () => {
      const sortedSubAbilities: Record<string, string[]> = {};

      for (const subAbility of standardSubAbilities) {
        const currentParent = subAbility.parentAbility;
        if (!currentParent) continue;

        if (!sortedSubAbilities[currentParent]) {
          sortedSubAbilities[currentParent] = [];
        }
        sortedSubAbilities[currentParent].push(subAbility.name);
      }

      return sortedSubAbilities;
    };

    const initialStats = await getInitialStatsForRace(data.race);
    if (initialStats == null)
      throw new Error(`No initial stats found for race ${data.race}`);

    const diceRolls = rollD20({ amount: 11 });

    res.status(StatusCodes.OK).send({
      main: mainAbilites.map(ability => ability.name),
      sub: sortSubAbilities(),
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

export const createCharacter = async (req: Request, res: Response) => {
  try {
    const { success, data, error } = createCharacterRequestSchema.safeParse(req.body);
    if (!success) {
      req.log.error(
        `Invalid Arguments for request /character-create/create: ${req.body} | ${z.prettifyError(error)}`
      );
      res.status(StatusCodes.BAD_REQUEST).send(`Invalid Request Body`);
      return;
    }

    const { player } = data;
    if (!player) {
      req.log.error('No player information found in request');
      res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: 'Player information is required' });
      return;
    }

    // Create the character object
    const characterData: CharacterInsertType = {
      name: data.generalData.name,
      player,
      sex: data.generalData.sex,
      age: data.generalData.age,
      height: data.generalData.height,
      maritalStatus: data.generalData.maritalStatus || null,
      religion: data.generalData.religion,
      occupation: data.generalData.occupation,
      race: data.generalData.race,
      level: 1,
    };

    // Insert the character
    const createdCharacter = await insertCharacter(characterData);

    // Process and insert character abilities
    const characterAbilitiesData: CharacterAbilitiesInsertType[] = [];

    for (const assignment of data.assignments) {
      // Get the ability by name
      const ability = await getAbilityByName(assignment.ability);
      if (!ability) {
        req.log.warn(`Ability not found: ${assignment.ability}`);
        continue;
      }

      // Determine the initial value from the roll or extra points
      let initialValue = 0;
      if (assignment.rollIdx !== null && assignment.rollIdx >= 0) {
        // Use the roll result as the initial value
        initialValue = assignment.total || 0;
      } else {
        // For abilities without a roll assignment
        initialValue = 0;
      }

      const increment =
        data.mainAbilityExtraPoints[assignment.ability] ||
        data.subAbilityExtraPoints[assignment.ability] ||
        0;
      const temporaryModifier = assignment.modifier || 0;

      characterAbilitiesData.push({
        characterId: createdCharacter.id,
        abilityId: ability.id,
        initialValue,
        increment,
        temporaryModifier,
      });
    }

    // Insert all character abilities
    if (characterAbilitiesData.length > 0) {
      await insertCharacterAbilities(characterAbilitiesData);
    }

    // Return the created character
    res.status(StatusCodes.CREATED).json({
      success: true,
      character: createdCharacter,
      message: 'Character created successfully',
    });
  } catch (err) {
    req.log.error('Error creating character: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, message: 'Internal Server Error' });
  }
};
