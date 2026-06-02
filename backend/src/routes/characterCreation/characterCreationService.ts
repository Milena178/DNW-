import {
  GeneralDataValidationRequest,
  GeneralDataValidationResponse,
  InitialRaceStatsSelectType,
} from '@shared/index';

const HEIGHT_RANGE_VALUE = 20;

export const isGeneralCharacterDataValid = (
  data: GeneralDataValidationRequest,
  stats: InitialRaceStatsSelectType
): GeneralDataValidationResponse => {
  if (!stats.isPlayable) {
    return { valid: false, message: 'Diese Rasse ist nicht spielbar.' };
  }

  if (data.height < stats.height - HEIGHT_RANGE_VALUE) {
    return {
      valid: false,
      message: `Dein Charakter ist zu klein, die Größe muss min. ${stats.height - HEIGHT_RANGE_VALUE} cm sein`,
    };
  }

  if (data.height > stats.height + HEIGHT_RANGE_VALUE) {
    return {
      valid: false,
      message: `Dein Charakter ist zu groß, die Größe darf max. ${stats.height + HEIGHT_RANGE_VALUE} cm sein`,
    };
  }

  if (stats.hasMaxAge && data.age > stats.maxAge!) {
    return {
      valid: false,
      message: `Dein Charakter ist zu alt, das Alter darf max. ${stats.maxAge} Jahre sein`,
    };
  }

  if (data.languages.length === 0) {
    return {
      valid: false,
      message: 'Wähle mindestens eine Sprache aus.',
    };
  }

  return { valid: true };
};
