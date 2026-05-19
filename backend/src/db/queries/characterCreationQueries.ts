import {
  initialRaceStats,
  InitialRaceStatsSelectType,
} from '@shared/db/schema/initialRaceStats';
import { RaceEnumType } from '@shared/index';
import { eq } from 'drizzle-orm';
import { db } from '..';

export const getInitialStatsForRace = async (
  race: RaceEnumType
): Promise<InitialRaceStatsSelectType | null> => {
  const row = await db
    .select()
    .from(initialRaceStats)
    .where(eq(initialRaceStats.race, race));
  return row.length === 1 ? (row[0] as InitialRaceStatsSelectType) : null;
};
