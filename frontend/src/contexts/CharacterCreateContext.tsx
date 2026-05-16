import { createFormContext } from '@mantine/form';
import type {
  InitialRaceStatsSelectType,
  OccupationEnumType,
  RaceEnumType,
  ReligionEnumType,
  SexEnumType,
} from '@shared/index';

export type CharacterCreateFormContextType = {
  generalData: CharacterGeneralDataFormType | null;
  abilitiesData: CharacterAbilitiesDataFormType | null;
  talentsData: null;
};

export type CharacterGeneralDataFormType = {
  name: string;
  sex: SexEnumType | null;
  age: number;
  height: number;
  maritalStatus?: string;
  religion: ReligionEnumType | null;
  race: RaceEnumType | null;
  occupation: OccupationEnumType | null;
};

export type CharacterAbilitiesDataFormType = {
  main: string[];
  init: Array<InitialRaceStatsSelectType>;
  rolls: number[];
};

export const getInitialCharacterCreateFormData = (): CharacterCreateFormContextType => {
  return {
    generalData: {
      name: '',
      sex: null,
      age: 0,
      height: 0,
      maritalStatus: '',
      religion: null,
      race: null,
      occupation: null,
    },
    abilitiesData: null,
    talentsData: null,
  };
};

export const [
  CharacterCreateFormProvider,
  useCharacterCreateFormContext,
  useCharacterCreateForm,
] = createFormContext<CharacterCreateFormContextType>();
