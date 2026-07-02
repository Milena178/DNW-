import z from 'zod';

export const characterAbilityUpdateRequestSchema = z.object({
  initialValue: z.number(),
  increment: z.number(),
  temporaryModifier: z.number(),
  totalValue: z.number(),
});

export type CharacterAbilityUpdateRequestType = z.infer<
  typeof characterAbilityUpdateRequestSchema
>;
