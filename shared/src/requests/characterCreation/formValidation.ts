import z from 'zod';
import {
  languageEnumSchema,
  LanguageEnumType,
  occupationEnumSchema,
  OccupationEnumType,
  raceEnumSchema,
  RaceEnumType,
  religionEnumSchema,
  ReligionEnumType,
  sexEnumSchema,
  SexEnumType,
} from '../../db/schema/enums';

export const generalDataValidationRequestSchema = z.object({
  name: z.string().nonempty(),
  sex: sexEnumSchema,
  age: z.number().gt(0),
  height: z.number().gt(0),
  maritalStatus: z.string(),
  religion: religionEnumSchema,
  race: raceEnumSchema,
  occupation: occupationEnumSchema,
  languages: languageEnumSchema.array(),
  birthDate: z.string().refine(dateStr => !isNaN(Date.parse(dateStr)), {
    message: 'Ungültiges Datumsformat',
  }),
});
export type GeneralDataValidationRequest = {
  name: string;
  sex: SexEnumType;
  age: number;
  height: number;
  maritalStatus: string;
  religion: ReligionEnumType;
  race: RaceEnumType;
  occupation: OccupationEnumType;
  languages: LanguageEnumType[];
  birthDate: string;
};

export const generalDataValidationResponseSchema = z.object({
  valid: z.boolean(),
  message: z.string().optional(),
});
export type GeneralDataValidationResponse = {
  valid: boolean;
  message?: string;
};
