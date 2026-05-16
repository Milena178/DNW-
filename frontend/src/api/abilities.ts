import { buildUrl } from './helper';
import type {
  CharacterAbilitiesDataFormType,
  CharacterGeneralDataFormType,
} from '../contexts/CharacterCreateContext';

export type InitialAbilitiesForCharacterReturnType = CharacterAbilitiesDataFormType;

export const getInitialAbilitiesForCharacter = async (
  formData: CharacterGeneralDataFormType | null
): Promise<InitialAbilitiesForCharacterReturnType | null> => {
  if (formData == null) return null;

  try {
    const response = await fetch(buildUrl('/character/create/abilities'), {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();

    return data as InitialAbilitiesForCharacterReturnType;
  } catch (err) {
    console.error(err);
    return null;
  }
};
