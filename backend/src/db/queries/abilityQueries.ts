import { abilities, type AbilityTypeEnumType } from '@shared/index';
import { eq } from 'drizzle-orm';
import { db } from '..';

export const getAllAbilitiesByAbilityType = async (type: AbilityTypeEnumType) => {
  return await db.select().from(abilities).where(eq(abilities.abilityType, type));
};
