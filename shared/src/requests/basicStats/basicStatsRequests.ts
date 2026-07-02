import z from 'zod';

export const basicStatsUpdateSchema = z.object({
  characterId: z.number(),
  type: z.enum(['increment', 'decrement']),
  amount: z.number().gt(0),
});

export type BasicStatsUpdateSchemaType = z.infer<typeof basicStatsUpdateSchema>;
