import {
  occupationEnumSchema,
  raceEnumSchema,
  religionEnumSchema,
  sexEnumSchema,
  type OccupationEnumType,
  type RaceEnumType,
  type ReligionEnumType,
  type SexEnumType,
} from '@shared/db/schema/enums';

type LabelType<T> = Array<{ value: T; label: string }>;

export const isSexEnum = (value: unknown): value is SexEnumType => {
  const { success } = sexEnumSchema.safeParse(value);
  return success;
};

export const sexEnumLabels: LabelType<SexEnumType> = [
  { value: 'male', label: 'männlich' },
  { value: 'female', label: 'weiblich' },
  { value: 'agender', label: 'agender' },
];

export const isReligionEnum = (value: unknown): value is ReligionEnumType => {
  const { success } = religionEnumSchema.safeParse(value);
  return success;
};

export const religionEnumLabels: LabelType<ReligionEnumType> = [
  { value: 'none', label: 'None' },
];

export const isRaceEnum = (value: unknown): value is RaceEnumType => {
  const { success } = raceEnumSchema.safeParse(value);
  return success;
};

export const raceEnumLabels: LabelType<RaceEnumType> = [
  { value: 'orc-goblin', label: 'Orkgoblin' },
  { value: 'goblin', label: 'Goblin' },
  { value: 'half-orc', label: 'Halbork' },
  { value: 'orc', label: 'Ork' },
  { value: 'dryad', label: 'Dryade' },
  { value: 'eulerich', label: 'Eulerich' },
  { value: 'halfling', label: 'Halbling' },
  { value: 'human', label: 'Mensch' },
  { value: 'tiefling', label: 'Tiefling' },
  { value: 'dragonborn', label: 'Drachengeborener' },
  { value: 'dwarf', label: 'Zwerg' },
  { value: 'half-elf', label: 'Halbelfe' },
  { value: 'high elf', label: 'Hochelfe' },
  { value: 'wood elf', label: 'Waldelfe' },
  { value: 'dark elf', label: 'Dunkelelfe' },
];

export const isOccupationEnum = (value: unknown) => {
  const { success } = occupationEnumSchema.safeParse(value);
  return success;
};

export const occupationEnumLabels: LabelType<OccupationEnumType> = [
  { value: 'none', label: 'None' },
  { value: 'blacksmith', label: 'Blacksmith' },
  { value: 'tanner', label: 'Tanner' },
  { value: 'magician', label: 'Magician' },
  { value: 'tailor', label: 'Tailor' },
  { value: 'alchemist', label: 'Alchemist' },
  { value: 'cook', label: 'Cook' },
];
