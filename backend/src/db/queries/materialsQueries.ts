import { materials } from '@shared/db/schema/materials';
import { db } from '..';

export const selectAllMaterials = async () => {
  const result = await db.select().from(materials);
  return result;
};
