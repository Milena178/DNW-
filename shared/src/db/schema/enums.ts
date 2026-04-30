import { pgEnum } from 'drizzle-orm/pg-core';

export const sexEnum = pgEnum('sex', ['male', 'female', 'agender']);

export const religionEnum = pgEnum('religion', ['none']);

export const languageEnum = pgEnum('language', [
  'common',
  'elvish',
  'dwarvish',
  'old_dwarvish',
  'orcish',
  'goblin',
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
