import z from 'zod';
import { raceEnumSchema, RaceEnumType } from '../../db/schema/enums';
import {
  initialRaceStatsSelectSchema,
  InitialRaceStatsSelectType,
} from '../../db/schema/initialRaceStats';

export const mainAbilitiesCharacterRequestSchema = z.object({
  race: raceEnumSchema,
});
export type MainAbilitiesCharacterRequest = {
  race: RaceEnumType;
};

export const mainAbilitiesCharacterResponseSchema = z.object({
  main: z.array(z.string()),
  init: initialRaceStatsSelectSchema,
  rolls: z.array(z.number()),
});
export type MainAbilitiesCharacterResponse = {
  main: string[];
  init: InitialRaceStatsSelectType;
  rolls: number[];
};
