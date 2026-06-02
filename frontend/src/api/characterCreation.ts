import { buildUrl } from './helper';
import type { CharacterGeneralDataFormType } from '../contexts/CharacterCreateFormContext';
import {
  createCharacterResponseSchema,
  type CharacterSelectType,
  type GeneralDataValidationResponse,
  type MainAbilitiesCharacterResponse,
  type RaceEnumType,
} from '@shared/index';
import z from 'zod';
import type { AbilitiesType } from '../components/characterDetail/CharacterAttributesTable';

export const getInitialAbilitiesForCharacter = async (
  race?: RaceEnumType | null
): Promise<MainAbilitiesCharacterResponse | null> => {
  if (race == null) return null;

  try {
    const response = await fetch(buildUrl('/character-create/abilities', { race }), {
      credentials: 'include',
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
      message: 'Das Formular ist ungültig. Bitte fülle alle erforderlichen Felder aus.',
    };
  }

  try {
    const response = await fetch(buildUrl('/character-create/validate/general-data'), {
      method: 'POST',
      credentials: 'include',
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
      message: 'Die Daten konnten nicht validiert werden, bitte versuche es erneut.',
    };
  }
};

export const createCharacter = async (
  generalData: CharacterGeneralDataFormType,
  playerName: string,
  assignments: AbilitiesType,
  mainAbilityExtraPoints: Record<string, number>,
  subAbilityExtraPoints: Record<string, number>
): Promise<{ success: boolean; message?: string; data?: CharacterSelectType }> => {
  try {
    const response = await fetch(buildUrl('/character-create/create'), {
      method: 'POST',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        player: playerName,
        generalData,
        assignments,
        mainAbilityExtraPoints,
        subAbilityExtraPoints,
      }),
    });

    const responseData = await response.json();
    const { success, data, error } =
      createCharacterResponseSchema.safeParse(responseData);
    if (!success) {
      console.error('Invalid response from server:', z.prettifyError(error));
      return {
        success: false,
        message: 'Dein Charakter konnte nicht erstellt werden, bitte versuche es erneut.',
      };
    }

    if (!response.ok) {
      console.error('Error response from server:', data?.message || 'Unknown error');
      return {
        success: false,
        message:
          data?.message ||
          'Dein Charakter konnte nicht erstellt werden, bitte versuche es erneut.',
      };
    }

    return {
      success: true,
      data: data.data,
    };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      message: 'Dein Charakter konnte nicht erstellt werden, bitte versuche es erneut.',
    };
  }
};
