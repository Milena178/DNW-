import {
  languageEnumSchema,
  mapLanguageEnumToGerman,
  mapOccupationEnumToGerman,
  mapRaceEnumToGerman,
  mapSexEnumToGerman,
  occupationEnumSchema,
  raceEnumSchema,
  religionEnumSchema,
  sexEnumSchema,
  type LanguageEnumType,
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

export const sexEnumLabels: LabelType<SexEnumType> = sexEnumSchema.options.map(sex => ({
  value: sex,
  label: mapSexEnumToGerman(sex),
}));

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

export const raceEnumLabels: LabelType<RaceEnumType> = raceEnumSchema.options.map(
  race => ({ value: race, label: mapRaceEnumToGerman(race) })
);

export const isOccupationEnum = (value: unknown) => {
  const { success } = occupationEnumSchema.safeParse(value);
  return success;
};

export const occupationEnumLabels: LabelType<OccupationEnumType> =
  occupationEnumSchema.options.map(occupation => ({
    value: occupation,
    label: mapOccupationEnumToGerman(occupation),
  }));

export const languageEnumLabels: LabelType<LanguageEnumType> =
  languageEnumSchema.options.map(lang => ({
    value: lang,
    label: mapLanguageEnumToGerman(lang),
  }));
