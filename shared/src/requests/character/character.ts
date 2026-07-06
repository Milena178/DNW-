import z from 'zod';
import { CharacterSelectType, charactersSelectSchema } from '../../db/schema/characters';
import {
  characterBasicStatsSelectSchema,
  CharacterBasicStatsSelectType,
} from '../../db/schema/characterBasicStats';

export type AbilitiesType = Array<{
  id?: number;
  name: string;
  stats: { start: number; increase?: number; temporary?: number };
  subAbilities?: AbilitiesType;
}>;

const abilitiesSchema = z.array(
  z.object({
    id: z.number().optional(),
    name: z.string().nonempty(),
    stats: z.object({
      start: z.number().gte(0),
      increase: z.number().gte(0).optional(),
      temporary: z.number().gte(0).optional(),
    }),
    subAbilities: z.array(
      z.object({
        id: z.number().optional(),
        name: z.string().nonempty(),
        stats: z.object({
          start: z.number().gte(0),
          increase: z.number().gte(0).optional(),
          temporary: z.number().gte(0).optional(),
        }),
      })
    ),
  })
);

export const characterByCampaignIdAndPlayerNameResponseSchema = z.array(
  z.object({
    character: z.object({
      ...charactersSelectSchema.shape,
      basicStats: characterBasicStatsSelectSchema,
    }),
    characterAbilities: abilitiesSchema,
  })
);

export type CharacterByCampaignIdAndPlayerNameResponseType = Array<{
  character: CharacterSelectType & { basicStats: CharacterBasicStatsSelectType };
  characterAbilities: AbilitiesType;
}>;

export const charactersWithPlayerSchema = charactersSelectSchema.extend({
  basicStats: characterBasicStatsSelectSchema,
  playerName: z.string(),
  playerImage: z.string().nullable().optional(),
});

export type CharacterWithPlayerType = z.infer<typeof charactersWithPlayerSchema>;

export const myCharactersResponseSchema = z.object({
  character: charactersSelectSchema.extend({
    campaign: z.string(),
    campaignId: z.number(),
  }),
});

export type MyCharacterResponseType = z.infer<typeof myCharactersResponseSchema>;

export const characterWithBasicStatsSchema = z.object({
  character: z.object({
    ...charactersSelectSchema.shape,
    basicStats: characterBasicStatsSelectSchema,
  }),
});

export type CharacterWithBasicStatsType = z.infer<typeof characterWithBasicStatsSchema>;
