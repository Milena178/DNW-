import {
  characterBasicStats,
  CharacterBasicStatsInsertType,
} from '@shared/db/schema/characterBasicStats';
import { eq, sql } from 'drizzle-orm';
import { db } from '..';

// we use any here because it's an annoying type to check :(
const STAT_FIELD_MAP: Record<string, any> = {
  health: characterBasicStats.healthCurrently,
  mana: characterBasicStats.manaCurrently,
  focus: characterBasicStats.focusCurrently,
  anger: characterBasicStats.angerCurrently,
};

export const updateBasicStatField = async (
  characterId: number,
  statType: 'health' | 'mana' | 'focus' | 'anger',
  amount: number,
  type: 'increment' | 'decrement'
) => {
  const field = STAT_FIELD_MAP[statType];
  const fieldName = `${statType}Currently`;

  const result = await db
    .update(characterBasicStats)
    .set({
      [fieldName]:
        type === 'increment' ? sql`${field} + ${amount}` : sql`${field} - ${amount}`,
    })
    .where(eq(characterBasicStats.characterId, characterId))
    .returning();

  return result;
};

export const insertBasicStatsForCharacter = async (
  data: CharacterBasicStatsInsertType
) => {
  const result = await db.insert(characterBasicStats).values(data).returning();
  return result;
};
