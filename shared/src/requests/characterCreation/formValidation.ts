import z from 'zod';
import {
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
  race: raceEnumSchema,
  height: z.number().gt(0),
  age: z.number().gt(0),
  maritalStatus: z.string().nonempty(),
  religion: religionEnumSchema,
  occupation: occupationEnumSchema,
});
export type GeneralDataValidationRequest = {
  name: string;
  sex: SexEnumType;
  race: RaceEnumType;
  height: number;
  age: number;
  maritalStatus: string;
  religion: ReligionEnumType;
  occupation: OccupationEnumType;
};

export const generalDataValidationResponseSchema = z.object({
  valid: z.boolean(),
  message: z.string().optional(),
});
export type GeneralDataValidationResponse = {
  valid: boolean;
  message?: string;
};
