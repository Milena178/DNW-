import type { MaterialSelectType } from '@shared/index';
import { buildUrl } from './helper';

export const fetchAllMaterials = async (): Promise<MaterialSelectType[]> => {
  const response = await fetch(buildUrl('/material'));

  if (!response.ok) {
    throw new Error('Fehler beim Laden der Materialien');
  }

  return response.json();
};
