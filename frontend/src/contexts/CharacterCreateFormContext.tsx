import { createFormContext, type UseFormInput } from '@mantine/form';
import type {
  LanguageEnumType,
  OccupationEnumType,
  RaceEnumType,
  ReligionEnumType,
  SexEnumType,
} from '@shared/index';
import {
  isOccupationEnum,
  isRaceEnum,
  isReligionEnum,
  isSexEnum,
} from '../utils/enumHelper';

export type CharacterCreateFormContextType = {
  generalData: CharacterGeneralDataFormType | null;
  // abilitiesData: null;
  // talentsData: null;
};

export type CharacterGeneralDataFormType = {
  name: string;
  sex: SexEnumType | null;
  age: number;
  height: number;
  maritalStatus: string;
  religion: ReligionEnumType | null;
  race: RaceEnumType | null;
  occupation: OccupationEnumType | null;
  languages: LanguageEnumType[];
  birthData: Date;
};

const initalGeneralData: CharacterGeneralDataFormType = {
  name: '',
  sex: null,
  age: 0,
  height: 0,
  maritalStatus: '',
  religion: null,
  race: null,
  occupation: null,
  languages: ['common'],
  birthData: new Date(),
};

export const getInitialCharacterCreateFormData = (): CharacterCreateFormContextType => {
  return {
    generalData: initalGeneralData,
    // abilitiesData: null,
    // talentsData: null,
  };
};

type CharacterCreateFormValidationType = UseFormInput<
  CharacterCreateFormContextType,
  CharacterCreateFormContextType
>['validate'];

export const characterCreateFormValidation: CharacterCreateFormValidationType = {
  generalData: {
    name: value => (!value || value.length === 0 ? 'Bitte gib einen Namen ein!' : null),
    sex: value => (!isSexEnum(value) ? 'Wähle ein Geschlecht aus!' : null),
    age: value => {
      if (typeof value !== 'number') return 'Wähle ein Alter aus!';

      return value <= 0 ? 'Dein Alter muss größer als 0 sein' : null;
    },
    height: value => {
      if (typeof value !== 'number') return 'Wähle eine Größe aus!';

      return value <= 0 ? 'Deine Größe muss größer als 0 sein' : null;
    },
    religion: value => (!isReligionEnum(value) ? 'Wähle eine Religion aus!' : null),
    race: value => (!isRaceEnum(value) ? 'Wähle eine Rasse aus!' : null),
    occupation: value => (!isOccupationEnum(value) ? 'Wähle ein Handwerk aus!' : null),
    languages: value =>
      value && value.length < 1 ? 'Wähle mindestens eine Sprache aus!' : null,
  },
  // abilitiesData: value => (value == null ? 'Fülle die Fähigkeiten aus!' : null),
  // talentsData: value => (value == null ? 'Fülle die Talente aus!' : null),
};

export const [
  CharacterCreateFormProvider,
  useCharacterCreateFormContext,
  useCharacterCreateForm,
] = createFormContext<CharacterCreateFormContextType>();
