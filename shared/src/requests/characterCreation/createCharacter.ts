import z from 'zod';
import { charactersSelectSchema } from '../../db/schema/characters';
import { generalDataValidationRequestSchema } from './formValidation';

export const createCharacterRequestSchema = z.object({
  campaignId: z.number().int().positive(),
  generalData: generalDataValidationRequestSchema,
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

export type CreateCharacterRequestType = z.infer<typeof createCharacterRequestSchema>;

export const createCharacterResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  data: charactersSelectSchema.optional(),
});
