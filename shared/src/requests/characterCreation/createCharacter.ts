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
      name: z.string().nonempty(),
      stats: z.object({
        start: z.number(),
        increase: z.number().optional(),
        temporary: z.number().optional(),
      }),
      subAbilities: z
        .array(
          z.object({
            name: z.string().nonempty(),
            stats: z.object({
              start: z.number(),
              increase: z.number().optional(),
              temporary: z.number().optional(),
            }),
          })
        )
        .optional(),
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
