import { initialRaceStats } from '@shared/db/schema/initialRaceStats';
import { RaceEnumType } from '@shared/index';
import { eq } from 'drizzle-orm';
import { db } from '..';

export const getInitialStatsForRace = async (race: RaceEnumType) => {
  return await db.select().from(initialRaceStats).where(eq(initialRaceStats.race, race));
};
