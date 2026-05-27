import z from 'zod';
import {
  characterAbilitiesSelectSchema,
  CharacterAbilitiesSelectType,
} from '../../db/schema/characterAbilities';
import { abilitiesSelectSchema, AbilitiesSelectType } from '../../db/schema/abilities';

export const characterAbilitiesByCharacterIdResponseSchema = z.array(
  z.object({
    character_abilities: characterAbilitiesSelectSchema,
    abilities: abilitiesSelectSchema,
  })
);

export type CharacterAbilitiesByCharacterIdResponseType = Array<{
  character_abilities: CharacterAbilitiesSelectType;
  abilities: AbilitiesSelectType;
}>;
