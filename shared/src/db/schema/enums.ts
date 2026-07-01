import { pgEnum } from 'drizzle-orm/pg-core';
import z from 'zod';

export const sexEnumSchema = z.enum([
  'male',
  'female',
  'agender',
  'non-binary',
  'divers',
]);
export type SexEnumType = z.infer<typeof sexEnumSchema>;
export const sexEnum = pgEnum('sex', [
  'male',
  'female',
  'agender',
  'non-binary',
  'divers',
]);
export const mapSexEnumToGerman = (value: SexEnumType) => {
  switch (value) {
    case 'male':
      return 'männlich';
    case 'female':
      return 'weiblich';
    case 'agender':
      return 'agender';
    case 'non-binary':
      return 'nicht-binär';
    case 'divers':
    default:
      return 'divers';
  }
};

export const religionEnumSchema = z.enum(['none']);
export type ReligionEnumType = z.infer<typeof religionEnumSchema>;
export const religionEnum = pgEnum('religion', ['none']);

export const languageEnumSchema = z.enum([
  'common',
  'elvish',
  'dwarvish',
  'old_dwarvish',
  'orc',
  'goblin',
  'gnomish',
  'giant',
  'halfling',
  'draconic',
  'infernal',
]);
export type LanguageEnumType = z.infer<typeof languageEnumSchema>;
export const languageEnum = pgEnum('language', [
  'common',
  'elvish',
  'dwarvish',
  'old_dwarvish',
  'orc',
  'goblin',
  'gnomish',
  'giant',
  'halfling',
  'draconic',
  'infernal',
]);
export const mapLanguageEnumToGerman = (value: LanguageEnumType) => {
  switch (value) {
    case 'elvish':
      return 'Elfisch';
    case 'dwarvish':
      return 'Zwergisch';
    case 'old_dwarvish':
      return 'Alt-Zwergisch';
    case 'orc':
      return 'Orkisch';
    case 'goblin':
      return 'Goblinisch';
    case 'gnomish':
      return 'Gnomisch';
    case 'giant':
      return 'Riesisch';
    case 'halfling':
      return 'Halblingisch';
    case 'draconic':
      return 'Drakonisch';
    case 'infernal':
      return 'Infernalisch';
    default:
    case 'common':
      return 'Gemeine Zunge';
  }
};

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
export type RaceEnumType = z.infer<typeof raceEnumSchema>;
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
export const mapRaceEnumToGerman = (value: RaceEnumType) => {
  switch (value) {
    case 'orc-goblin':
      return 'Orkgoblin';
    case 'goblin':
      return 'Goblin';
    case 'half-orc':
      return 'Halbork';
    case 'orc':
      return 'Ork';
    case 'dryad':
      return 'Dryade';
    case 'eulerich':
      return 'Eulerich';
    case 'halfling':
      return 'Halbling';
    case 'human':
      return 'Mensch';
    case 'tiefling':
      return 'Tiefling';
    case 'dragonborn':
      return 'Drachengeborener';
    case 'dwarf':
      return 'Zwerg';
    case 'half-elf':
      return 'Habelf';
    case 'high elf':
      return 'Hochelf';
    case 'wood elf':
      return 'Waldelf';
    case 'dark elf':
      return 'Dunkelelf';
    default:
      return '';
  }
};

export const occupationEnumSchema = z.enum([
  'none',
  'goldsmith',
  'armorsmith',
  'weaponsmith',
  'tanner',
  'magician',
  'tailor',
  'alchemist',
  'cook',
]);
export type OccupationEnumType = z.infer<typeof occupationEnumSchema>;
export const occupationEnum = pgEnum('occupation', [
  'none',
  'goldsmith',
  'armorsmith',
  'weaponsmith',
  'tanner',
  'magician',
  'tailor',
  'alchemist',
  'cook',
]);
export const mapOccupationEnumToGerman = (value: OccupationEnumType) => {
  switch (value) {
    case 'none':
      return 'Kein Beruf';
    case 'goldsmith':
      return 'Goldschmied';
    case 'armorsmith':
      return 'Rüstungsschmied';
    case 'weaponsmith':
      return 'Waffenschmied';
    case 'tanner':
      return 'Gerber';
    case 'magician':
      return 'Magikus';
    case 'tailor':
      return 'Schneider';
    case 'alchemist':
      return 'Alchemist';
    case 'cook':
      return 'Koch';
    default:
      return '';
  }
};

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
export type MainAbilitiesEnumType = z.infer<typeof mainAbilitiesEnumSchema>;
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

export const mapMainAbilitiesToGerman = (ability: string): string => {
  if (!mainAbilitiesEnumSchema.safeParse(ability).success) return ability;

  switch (ability) {
    case 'willpower':
      return 'Willenskraft';
    case 'intelligence':
      return 'Intelligenz';
    case 'charisma':
      return 'Charisma';
    case 'initiative':
      return 'Initiative';
    case 'dexterity':
      return 'Geschick';
    case 'strength':
      return 'Stärke';
    case 'resistance':
      return 'Widerstand';
    case 'agility':
      return 'Gewandtheit';
    case 'ballistic skills':
      return 'Ballistische Fähigkeiten';
    case 'combat skills':
      return 'Kampfgeschick';
    case 'spell casting':
      return 'Magie wirken';
    default:
      return ability;
  }
};

export const subAbilitiesEnumSchema = z.enum([
  'endurance',
  'body control',
  'composure',
  'taming',
  'meditate',
  'language knowledge',
  'knowledge',
  'natural knowledge',
  'composing',
  'research',
  'diplomacy',
  'magic absorption',
  'tactics',
  'haggling',
  'seduction',
  'singing',
  'leadership',
  'deception',
  'entertainment',
  'prayer',
  'animal care',
  'acting',
  'appraising',
  'navigation',
  'perception',
  'intuition',
  'tracking',
  'cooking',
  'art',
  'lockpicking',
  'theft',
  'healing',
  'fishing',
  'sailing',
  'training',
  'playing music',
  'riding',
  'crafting',
  'intimidation',
  'torture',
  'meditate (anger)',
  'survival',
  'drinking',
  'magic resistance',
  'dancing',
  'climbing',
  'dodging',
  'stealth',
  'swimming',
  'acrobatics',
  'meditate (focus)',
  'throwing',
  'ranged combat',
  'melee combat',
  'unarmed',
  'counter',
  'mana sense',
  'counterspell',
  'undivided magic',
  'earth magic',
  'fire magic',
  'air magic',
  'water magic',
  'beast magic',
  'plant magic',
  'curse magic',
  'psycho magic',
  'dark magic',
  'light magic',
  'necromancy',
  'heavens magic',
  'hell magic',
  'space magic',
  'time magic',
  'creation magic',
  'destruction magic',
  'elemental magic',
]);
export type SubAbilitiesEnumType = z.infer<typeof subAbilitiesEnumSchema>;

export const mapSubAbilitiesToGerman = (ability: string): string => {
  const { success, data } = subAbilitiesEnumSchema.safeParse(ability);
  if (!success) return ability;

  switch (data) {
    case 'endurance':
      return 'Ausdauer';
    case 'body control':
      return 'Körperbeherrschung';
    case 'composure':
      return 'Besonnenheit';
    case 'taming':
      return 'Zähmen';
    case 'meditate':
      return 'Meditieren';
    case 'language knowledge':
      return 'Sprachenkunde';
    case 'knowledge':
      return 'Wissen (x)';
    case 'natural knowledge':
      return 'Naturkunde';
    case 'composing':
      return 'Komponieren';
    case 'research':
      return 'Nachforschen';
    case 'diplomacy':
      return 'Diplomatie';
    case 'magic absorption':
      return 'Magieabsorption';
    case 'tactics':
      return 'Taktik';
    case 'haggling':
      return 'Feilschen';
    case 'seduction':
      return 'Verführen';
    case 'singing':
      return 'Singen';
    case 'leadership':
      return 'Anführen';
    case 'deception':
      return 'Täuschen';
    case 'entertainment':
      return 'Unterhalten';
    case 'prayer':
      return 'Beten';
    case 'animal care':
      return 'Tiere pflegen';
    case 'acting':
      return 'Schauspielen';
    case 'appraising':
      return 'Schätzen';
    case 'navigation':
      return 'Orientierung';
    case 'perception':
      return 'Wahrnehmung';
    case 'intuition':
      return 'Intuition';
    case 'tracking':
      return 'Spuren lesen';
    case 'cooking':
      return 'Kochen';
    case 'art':
      return 'Kunst';
    case 'lockpicking':
      return 'Schlösser knacken';
    case 'theft':
      return 'Stehlen';
    case 'healing':
      return 'Verarzten';
    case 'fishing':
      return 'Angeln';
    case 'sailing':
      return 'Segeln';
    case 'training':
      return 'Dressieren';
    case 'playing music':
      return 'Musizieren';
    case 'riding':
      return 'Reiten';
    case 'crafting':
      return 'Handwerk';
    case 'intimidation':
      return 'Einschüchtern';
    case 'torture':
      return 'Foltern';
    case 'meditate (anger)':
      return 'Meditieren (Zorn)';
    case 'survival':
      return 'Überleben';
    case 'drinking':
      return 'Zechen';
    case 'magic resistance':
      return 'Magieresistenz';
    case 'dancing':
      return 'Tanzen';
    case 'climbing':
      return 'Klettern';
    case 'dodging':
      return 'Ausweichen';
    case 'stealth':
      return 'Schleichen';
    case 'swimming':
      return 'Schwimmen';
    case 'acrobatics':
      return 'Artistik';
    case 'meditate (focus)':
      return 'Meditieren (Fokus)';
    case 'throwing':
      return 'Werfen';
    case 'ranged combat':
      return 'Fernkampf';
    case 'melee combat':
      return 'Nahkampf';
    case 'unarmed':
      return 'Freihand';
    case 'counter':
      return 'Kontern';
    case 'mana sense':
      return 'Magiegespür';
    case 'counterspell':
      return 'Counterspell';
    case 'undivided magic':
      return 'Ungeteilte Magie';
    case 'earth magic':
      return 'Erdmagie';
    case 'fire magic':
      return 'Feuermagie';
    case 'air magic':
      return 'Luftmagie';
    case 'water magic':
      return 'Wassermagie';
    case 'beast magic':
      return 'Bestienmagie';
    case 'plant magic':
      return 'Pflanzenmagie';
    case 'curse magic':
      return 'Fluchmagie';
    case 'psycho magic':
      return 'Psychomagie';
    case 'dark magic':
      return 'Dunkelmagie';
    case 'light magic':
      return 'Lichtmagie';
    case 'necromancy':
      return 'Nekromantie';
    case 'heavens magic':
      return 'Himmelsmagie';
    case 'hell magic':
      return 'Höllenmagie';
    case 'space magic':
      return 'Raummagie';
    case 'time magic':
      return 'Zeitmagie';
    case 'creation magic':
      return 'Erschaffungsmagie';
    case 'destruction magic':
      return 'Zerstörungsmagie';
    case 'elemental magic':
      return 'Elementarmagie';
    default:
      return ability;
  }
};

export const abilityTypeEnum = pgEnum('abilityType', ['standard', 'extra', 'main']);
export const abilityTypeEnumSchema = z.enum(['standard', 'extra', 'main']);
export type AbilityTypeEnumType = z.infer<typeof abilityTypeEnumSchema>;

export const abilityConditionTypeEnumSchema = z.enum(['talent', 'level', 'abilityScore']);
export type AbilityConditionTypeEnumType = z.infer<typeof abilityConditionTypeEnumSchema>;
export const abilityConditionTypeEnum = pgEnum('abilityConditionType', [
  'talent',
  'level',
  'abilityScore',
]);

export const campaignRoleEnum = pgEnum('campaignRole', ['player', 'dm']);
export const campaignRoleEnumSchema = z.enum(['player', 'dm']);
export type CampaignRoleEnumType = z.infer<typeof campaignRoleEnumSchema>;

export type AdventureRankEnumType =
  | 'F'
  | 'E'
  | 'D'
  | 'C'
  | 'B'
  | 'A'
  | 'S'
  | 'S*'
  | 'S**';
export const adventureRankEnum = pgEnum('adventureRank', [
  'F',
  'E',
  'D',
  'C',
  'B',
  'A',
  'S',
  'S*',
  'S**',
]);

export type SocialStatusRankEnumType =
  | 'Vogelfreier'
  | 'Ausgestoßener'
  | 'Niederer'
  | 'Schlichter'
  | 'Bewährter'
  | 'Geachteter'
  | 'Hochwürdiger'
  | 'Einflussreicher'
  | 'Erhabener'
  | 'Legendärer'
  | 'Göttlicher';
export const socialStatusRankEnum = pgEnum('socialStatusRank', [
  'Vogelfreier',
  'Ausgestoßener',
  'Niederer',
  'Schlichter',
  'Bewährter',
  'Geachteter',
  'Hochwürdiger',
  'Einflussreicher',
  'Erhabener',
  'Legendärer',
  'Göttlicher',
]);

export type AuditActionTypeEnumType =
  | 'CHARACTER_CREATED'
  | 'CHARACTER_DELETED'
  | 'ABILITY_CHANGED'
  | 'BASIC_STAT_CHANGED';
export const auditActionTypeEnum = pgEnum('auditActionType', [
  'CHARACTER_CREATED',
  'CHARACTER_DELETED',
  'ABILITY_CHANGED',
  'BASIC_STAT_CHANGED',
]);

export type AuditEntityTypeEnumType = 'CHARACTER' | 'ABILITY' | 'BASIC_STAT';
export const auditEntityTypeEnum = pgEnum('auditEntityType', [
  'CHARACTER',
  'ABILITY',
  'BASIC_STAT',
]);

export const materialTypeEnumSchema = z.enum([
  'metal',
  'wood',
  'crystal',
  'magic crystal',
  'plant',
  'monster loot',
  'leather',
  'fabric',
  'liquid',
  'stone',
  'food',
]);

export type MaterialTypeEnumType = z.infer<typeof materialTypeEnumSchema>;
export const materialTypeEnum = pgEnum('materialType', [
  'metal',
  'wood',
  'crystal',
  'magic crystal',
  'plant',
  'monster loot',
  'leather',
  'fabric',
  'liquid',
  'stone',
  'food',
]);

export const mapMaterialTypeEnumToGerman = (value: MaterialTypeEnumType) => {
  switch (value) {
    case 'metal':
      return 'Metall';
    case 'wood':
      return 'Holz';
    case 'crystal':
      return 'Kristall';
    case 'magic crystal':
      return 'Magiekristall';
    case 'plant':
      return 'Pflanze';
    case 'monster loot':
      return 'Monsterloot';
    case 'leather':
      return 'Leder';
    case 'fabric':
      return 'Stoff';
    case 'liquid':
      return 'Flüssigkeit';
    case 'stone':
      return 'Stein';
    case 'food':
      return 'Nahrung';
    default:
      return '';
  }
};

export const rarityEnumSchema = z.enum([
  'common',
  'uncommon',
  'rare',
  'scant',
  'exquisite',
  'extremely rare',
  'sublime',
  'epic',
  'legendary',
  'mythical',
]);
export type RarityEnumType = z.infer<typeof rarityEnumSchema>;
export const rarityEnum = pgEnum('rarity', [
  'common',
  'uncommon',
  'rare',
  'scant',
  'exquisite',
  'extremely rare',
  'sublime',
  'epic',
  'legendary',
  'mythical',
]);

export const mapRarityEnumToGerman = (value: RarityEnumType) => {
  switch (value) {
    case 'common':
      return 'Gewöhnlich';
    case 'uncommon':
      return 'Ungewöhnlich';
    case 'rare':
      return 'Rar';
    case 'scant':
      return 'Selten';
    case 'exquisite':
      return 'Erlesen';
    case 'extremely rare':
      return 'Sehr selten';
    case 'sublime':
      return 'Erhaben';
    case 'epic':
      return 'Episch';
    case 'legendary':
      return 'Legendär';
    case 'mythical':
      return 'Mythisch';
    default:
      return '';
  }
};

export const mapRarityEnumToColor = (value: RarityEnumType): string => {
  switch (value) {
    case 'common':
      return 'greyblue.6';
    case 'uncommon':
      return 'green.7';
    case 'rare':
      return 'teal.9';
    case 'scant':
      return 'darkblue.6';
    case 'exquisite':
      return 'navy.8';
    case 'extremely rare':
      return 'grape.7';
    case 'sublime':
      return 'pink.7';
    case 'epic':
      return 'gold.5';
    case 'legendary':
      return 'orange.7';
    case 'mythical':
      return 'red.8';
    default:
      return 'gray';
  }
};

export const materialoccurranceEnumSchema = z.enum([
  'terrestrial',
  'water',
  'underground',
  'air',
]);
export type MaterialoccurranceEnumType = z.infer<typeof materialoccurranceEnumSchema>;
export const materialoccurranceEnum = pgEnum('material_occurrance', [
  'terrestrial',
  'water',
  'underground',
  'air',
]);

export const mapMaterialoccurranceEnumToGerman = (value: MaterialoccurranceEnumType) => {
  switch (value) {
    case 'terrestrial':
      return 'Land';
    case 'water':
      return 'Wasser';
    case 'underground':
      return 'Im Boden';
    case 'air':
      return 'Luft';
    default:
      return '';
  }
};

export const temperatureEnumSchema = z.enum(['cold', 'moderate', 'warm']);
export type TemperatureEnumType = z.infer<typeof temperatureEnumSchema>;
export const temperatureEnum = pgEnum('temperature', ['cold', 'moderate', 'warm']);

export const weaponHandlingEnumSchema = z.enum(['single', 'dual']);
export type WeaponHandlingEnumType = z.infer<typeof weaponHandlingEnumSchema>;
export const weaponHandlingEnum = pgEnum('weapon_handling_enum', ['single', 'dual']);

export const baseWeaponTypeEnumSchema = z.enum(['meele', 'range', 'magic']);
export type BaseWeaponTypeEnumType = z.infer<typeof baseWeaponTypeEnumSchema>;
export const baseWeaponTypeEnum = pgEnum('base_weapon_type', ['meele', 'range', 'magic']);
export const mapTemperatureEnumToGerman = (value: TemperatureEnumType) => {
  switch (value) {
    case 'cold':
      return 'Kalt';
    case 'moderate':
      return 'Gemäßigt';
    case 'warm':
      return 'Warm';
    default:
      return '';
  }
};
