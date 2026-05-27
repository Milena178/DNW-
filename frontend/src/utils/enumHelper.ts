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
  { value: 'non-binary', label: 'nicht binär' },
  { value: 'divers', label: 'divers' },
];

export const isReligionEnum = (value: unknown): value is ReligionEnumType => {
  const { success } = religionEnumSchema.safeParse(value);
  return success;
};

export const religionEnumLabels: LabelType<ReligionEnumType> = [
  { value: 'none', label: 'Keine' },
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
  { value: 'half-elf', label: 'Halbelf' },
  { value: 'high elf', label: 'Hochelf' },
  { value: 'wood elf', label: 'Waldelf' },
  { value: 'dark elf', label: 'Dunkelelf' },
];

export const isOccupationEnum = (value: unknown) => {
  const { success } = occupationEnumSchema.safeParse(value);
  return success;
};

export const occupationEnumLabels: LabelType<OccupationEnumType> = [
  { value: 'none', label: 'Kein Beruf' },
  { value: 'blacksmith', label: 'Schmied' },
  { value: 'tanner', label: 'Gerber' },
  { value: 'magician', label: 'Magikus' },
  { value: 'tailor', label: 'Schneider' },
  { value: 'alchemist', label: 'Alchemist' },
  { value: 'cook', label: 'Koch' },
];
