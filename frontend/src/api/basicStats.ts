import { characterBasicStatsSelectSchema } from '@shared/db/schema/characterBasicStats';
import { buildUrl } from './helper';

export const updateBasicStats = async (
  characterId: number,
  statType: 'health' | 'mana' | 'focus' | 'anger',
  type: 'increment' | 'decrement',
  amount: number
) => {
  try {
    const response = await fetch(buildUrl(`/basic-stats/${statType}`), {
      method: 'put',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ characterId, type, amount }),
    });
    const data = await response.json();
    characterBasicStatsSelectSchema.parse(data);

    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
};
