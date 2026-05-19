import z from 'zod';
import {
  occupationEnumSchema,
  raceEnumSchema,
  religionEnumSchema,
  sexEnumSchema,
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
export type GeneralDataValidationRequest = z.infer<
  typeof generalDataValidationRequestSchema
>;

export const generalDataValidationResponseSchema = z.object({
  valid: z.boolean(),
  message: z.string().optional(),
});
export type GeneralDataValidationResponse = z.infer<
  typeof generalDataValidationResponseSchema
>;
