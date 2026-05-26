import z from 'zod';
import {
  occupationEnumSchema,
  raceEnumSchema,
  religionEnumSchema,
  sexEnumSchema,
} from '../../db/schema/enums';
import { charactersSelectSchema } from '../../db/schema/characters';

export const createCharacterRequestSchema = z.object({
  generalData: z.object({
    name: z.string().nonempty(),
    sex: sexEnumSchema,
    race: raceEnumSchema,
    age: z.number().gt(0),
    height: z.number().gt(0),
    maritalStatus: z.string().optional(),
    religion: religionEnumSchema,
    occupation: occupationEnumSchema,
  }),
  player: z.string().nonempty(),
  assignments: z.array(
    z.object({
      id: z.string(),
      ability: z.string(),
      rollIdx: z.number().nullable(),
      modifier: z.number(),
      total: z.number().nullable(),
    })
  ),
  mainAbilityExtraPoints: z.record(z.string(), z.number()),
  subAbilityExtraPoints: z.record(z.string(), z.number()),
});

export const createCharacterResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  data: charactersSelectSchema.optional(),
});
