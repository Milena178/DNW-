import { buildUrl } from './helper';
import type { CharacterGeneralDataFormType } from '../contexts/CharacterCreateContext';
import type {
  GeneralDataValidationResponse,
  MainAbilitiesCharacterRequest,
  MainAbilitiesCharacterResponse,
} from '@shared/index';

export const getInitialAbilitiesForCharacter = async (
  formData: MainAbilitiesCharacterRequest | null
): Promise<MainAbilitiesCharacterResponse | null> => {
  if (formData == null) return null;

  try {
    const response = await fetch(buildUrl('/character-create/abilities'), {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();

    return data as MainAbilitiesCharacterResponse;
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const validateGeneralCharacterData = async (
  formData: CharacterGeneralDataFormType | null
): Promise<GeneralDataValidationResponse> => {
  if (formData == null) {
    return {
      valid: false,
      message:
        'Das Formular ist ungültig. Bitte füllen Sie alle erforderlichen Felder aus.',
    };
  }

  try {
    const response = await fetch(buildUrl('/character-create/validate/general-data'), {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();

    return data as GeneralDataValidationResponse;
  } catch (err) {
    console.error(err);
    return {
      valid: false,
      message: 'Die Daten konnten nicht validiert werden, bitte versuchen Sie es erneut.',
    };
  }
};
