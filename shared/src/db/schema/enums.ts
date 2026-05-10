import { pgEnum } from 'drizzle-orm/pg-core';
import z from 'zod';

export type SexEnumType = 'male' | 'female' | 'agender';
export const sexEnumSchema = z.enum(['male', 'female', 'agender']);
export const sexEnum = pgEnum('sex', ['male', 'female', 'agender']);

export type ReligionEnumType = 'none';
export const religionEnumSchema = z.enum(['none']);
export const religionEnum = pgEnum('religion', ['none']);

export type LanguageEnumType =
  | 'common'
  | 'elvish'
  | 'dwarvish'
  | 'old_dwarvish'
  | 'orcish'
  | 'goblin';
export const languageEnumSchema = z.enum([
  'common',
  'elvish',
  'dwarvish',
  'old_dwarvish',
  'orcish',
  'goblin',
]);
export const languageEnum = pgEnum('language', [
  'common',
  'elvish',
  'dwarvish',
  'old_dwarvish',
  'orcish',
  'goblin',
]);

export type RaceEnumType =
  | 'orc-goblin'
  | 'goblin'
  | 'half-orc'
  | 'orc'
  | 'dryad'
  | 'eulerich'
  | 'halfling'
  | 'human'
  | 'tiefling'
  | 'dragonborn'
  | 'dwarf'
  | 'half-elf'
  | 'high elf'
  | 'wood elf'
  | 'dark elf'
  | 'demon lord'
  | 'undead'
  | 'ghost'
  | 'gnome'
  | 'devil'
  | 'fairy'
  | 'wereanimal'
  | 'vampire'
  | 'angel';
export const raceEnumSchema = z.enum([
  'orc-goblin',
  'goblin',
  'half-orc',
  'orc',
  'dryad',
  'eulerich',
  'halfling',
  'human',
  'tiefling',
  'dragonborn',
  'dwarf',
  'half-elf',
  'high elf',
  'wood elf',
  'dark elf',
  'demon lord',
  'undead',
  'ghost',
  'gnome',
  'devil',
  'fairy',
  'wereanimal',
  'vampire',
  'angel',
]);
export const raceEnum = pgEnum('race', [
  'orc-goblin',
  'goblin',
  'half-orc',
  'orc',
  'dryad',
  'eulerich',
  'halfling',
  'human',
  'tiefling',
  'dragonborn',
  'dwarf',
  'half-elf',
  'high elf',
  'wood elf',
  'dark elf',
  'demon lord',
  'undead',
  'ghost',
  'gnome',
  'devil',
  'fairy',
  'wereanimal',
  'vampire',
  'angel',
]);

export type OccupationEnumType =
  | 'none'
  | 'blacksmith'
  | 'tanner'
  | 'magician'
  | 'tailor'
  | 'alchemist'
  | 'cook';
export const occupationEnumSchema = z.enum([
  'none',
  'blacksmith',
  'tanner',
  'magician',
  'tailor',
  'alchemist',
  'cook',
]);
export const occupationEnum = pgEnum('occupation', [
  'none',
  'blacksmith',
  'tanner',
  'magician',
  'tailor',
  'alchemist',
  'cook',
]);

export type MainAbilitiesEnumType =
  | 'willpower'
  | 'intelligence'
  | 'charisma'
  | 'initiative'
  | 'dexterity'
  | 'strength'
  | 'resistance'
  | 'agility'
  | 'ballistic skills'
  | 'combat skills'
  | 'spell casting';
export const mainAbilitiesEnumSchema = z.enum([
  'willpower',
  'intelligence',
  'charisma',
  'initiative',
  'dexterity',
  'strength',
  'resistance',
  'agility',
  'ballistic skills',
  'combat skills',
  'spell casting',
]);
export const mainAbilitiesEnum = pgEnum('mainAbilities', [
  'willpower',
  'intelligence',
  'charisma',
  'initiative',
  'dexterity',
  'strength',
  'resistance',
  'agility',
  'ballistic skills',
  'combat skills',
  'spell casting',
]);

export type AbilityTypeEnumType = 'standard' | 'extra' | 'main';
export const abilityTypeEnumSchema = z.enum(['standard', 'extra', 'main']);
export const abilityTypeEnum = pgEnum('abilityType', ['standard', 'extra', 'main']);

export type AbilityConditionTypeEnumType = 'talent' | 'level' | 'abilityScore';
export const abilityConditionTypeEnumSchema = z.enum(['talent', 'level', 'abilityScore']);
export const abilityConditionTypeEnum = pgEnum('abilityConditionType', [
  'talent',
  'level',
  'abilityScore',
]);
