import type { Response, Request } from 'express';
import { StatusCodes } from 'http-status-codes';
import z from 'zod';
import { getAllAbilitiesByAbilityType } from '../../db/queries/abilityQueries';
import { getInitialStatsForRace } from '../../db/queries/characterCreationQueries';
import { rollD20 } from '../../utils/dice';
import { eq } from 'drizzle-orm';
import {
  createCharacterRequestSchema,
  generalDataValidationRequestSchema,
  mainAbilitiesCharacterRequestSchema,
  MainAbilitiesCharacterResponse,
  characters,
  initialRaceStats,
  characterAbilities,
  buildAuditMessage,
  charactersToCampaigns,
} from '@shared/index';
import { characterBasicStats } from '@shared/db/schema/characterBasicStats';
import {
  createCharacterForInsert,
  isGeneralCharacterDataValid,
  prepareCharacterAbilitiesData,
  calculateCharacterBasicStats,
} from '../../services/characterCreationService';
import { db } from '../../db';
import { createNewAuditLog } from '../../services/auditLogsService';
import { selectCharactersByPlayerAndCampaignId } from '../../db/queries/characterQueries';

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

    const player = req.user;
    if (!player) {
      req.log.error('No User is logged in');
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'Unauthorized' });
      return;
    }

    const existingCharacter = await selectCharactersByPlayerAndCampaignId(
      player.id,
      data.campaignId
    );
    if (existingCharacter.length > 0) {
      res.status(StatusCodes.CONFLICT).json({
        error: 'Du hast bereits einen Charakter in dieser Kampagne.',
      });
      return;
    }

    const { calculatedAgeStrength, characterData } = createCharacterForInsert(
      data.generalData,
      player.id
    );

    await db.transaction(async tx => {
      // insert character
      const createdCharacter = await tx
        .insert(characters)
        .values(characterData)
        .returning();
      const characterId = createdCharacter[0].id;

      // insert character to campaign
      await tx.insert(charactersToCampaigns).values({
        characterId,
        campaignId: data.campaignId,
      });

      // get initial stats
      const initialStatsResult = await tx
        .select({
          socialStatus: initialRaceStats.socialStatus,
          movement: initialRaceStats.movement,
          destinyPoints: initialRaceStats.destinyPoints,
          toughnessPoints: initialRaceStats.toughnessPoints,
        })
        .from(initialRaceStats)
        .where(eq(initialRaceStats.race, data.generalData.race));
      if (!initialStatsResult || initialStatsResult.length === 0) {
        throw new Error(`No initial stats found for race ${data.generalData.race}`);
      }

      const initialStats = initialStatsResult[0];
      const { characterAbilitiesData, mainAbilitiesForCalcData } =
        await prepareCharacterAbilitiesData(
          characterId,
          data.assignments,
          data.mainAbilityExtraPoints,
          data.subAbilityExtraPoints
        );

      if (characterAbilitiesData.length > 0) {
        await tx.insert(characterAbilities).values(characterAbilitiesData);
      }

      const basicStatsData = calculateCharacterBasicStats(
        characterId,
        mainAbilitiesForCalcData,
        calculatedAgeStrength,
        initialStats
      );

      await tx.insert(characterBasicStats).values(basicStatsData);

      await createNewAuditLog(
        'CHARACTER_CREATED',
        {
          changes: {},
          entityType: 'CHARACTER',
          entityId: characterId,
          characterId,
          campaignId: data.campaignId,
          userId: player.id,
          description: buildAuditMessage('CHARACTER_CREATED', {
            characterName: characterData.name,
            userName: player.name,
          }),
        },
        tx
      );
    });

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: 'Character created successfully',
    });
  } catch (err) {
    req.log.error('Error creating character: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, message: 'Internal Server Error' });
  }
};
