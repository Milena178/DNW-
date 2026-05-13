import {
  occupationEnumSchema,
  raceEnumSchema,
  religionEnumSchema,
  sexEnumSchema,
} from '@shared/index';
import z from 'zod';

export const getAbilitiesForCharacterRequestSchema = z.object({
  name: z.string().nonempty(),
  sex: sexEnumSchema,
  race: raceEnumSchema,
  height: z.number().gt(0),
  age: z.number().gt(0),
  marital_status: z.string().nonempty(),
  religion: religionEnumSchema,
  occupation: occupationEnumSchema,
});
