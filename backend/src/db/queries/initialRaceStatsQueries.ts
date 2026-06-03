import { initialRaceStats, RaceEnumType } from '@shared/index';
import { db } from '..';
import { eq } from 'drizzle-orm';

export const getStatsForCharacterCreation = async (race: RaceEnumType) => {
  const result = await db
    .select({
      socialStatus: initialRaceStats.socialStatus,
      movement: initialRaceStats.movement,
      destinyPoints: initialRaceStats.destinyPoints,
      toughnessPoints: initialRaceStats.toughnessPoints,
    })
    .from(initialRaceStats)
    .where(eq(initialRaceStats.race, race));

  return result.length === 1 ? result[0] : null;
};
