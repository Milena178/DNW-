import { date, integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import {
  adventureRankEnum,
  AdventureRankEnumType,
  languageEnum,
  LanguageEnumType,
  occupationEnum,
  OccupationEnumType,
  raceEnum,
  RaceEnumType,
  religionEnum,
  ReligionEnumType,
  sexEnum,
  SexEnumType,
} from './enums';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';
import { charactersToCampaigns } from './charactersToCampaigns';
import { characterAbilities } from './characterAbilities';
import { characterBasicStats } from './characterBasicStats';
import { user } from './auth';
import { characterInventory } from './characterInventory';

export const characters = pgTable('characters', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name', { length: 256 }).notNull(),
  level: integer('level').default(1).notNull(),
  adventureRank: adventureRankEnum('adventure_rank'),
  userId: text('user_id')
    .notNull()
    .references(() => user.id),

  sex: sexEnum('sex').notNull(),
  age: integer('age').notNull(),
  relativeAge: integer('relative_age'),
  height: integer('height'),
  maritalStatus: text('marital_status'),
  religion: religionEnum('religion').default('none').notNull(),
  languages: languageEnum('languages').array().default(['common']),
  birthDate: date('birth_date').defaultNow(),
  ageStrength: integer('age_strength').default(1).notNull(),
  race: raceEnum('race').notNull(),
  occupation: occupationEnum('occupation').default('none').notNull(),

  ...timestamps,
});

export const relation = relations(characters, ({ many, one }) => ({
  charactersToCampaigns: many(charactersToCampaigns),
  characterAbilities: many(characterAbilities),
  characterBasicStats: one(characterBasicStats),
  user: one(user),
  characterInventory: many(characterInventory),
}));

type CharacterType = {
  id: number;
  name: string;
  level?: number;
  adventureRank?: AdventureRankEnumType | null;
  userId: string;
  sex: SexEnumType;
  age: number;
  relativeAge?: number | null;
  height?: number | null;
  maritalStatus?: string | null;
  religion?: ReligionEnumType;
  languages?: Array<LanguageEnumType> | null;
  birthDate?: string | null;
  ageStrength?: number;
  race: RaceEnumType;
  occupation?: OccupationEnumType;
  createdAt: Date;
  updatedAt: Date | null;
};

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({
    coerce: { date: true },
  });

export type CharacterSelectType = CharacterType;
export const charactersSelectSchema = createSelectSchema(characters);

export type CharacterInsertType = Omit<CharacterType, 'id' | 'createdAt' | 'updatedAt'>;
export const charactersInsertSchema = createInsertSchema(characters).omit({
  createdAt: true,
  updatedAt: true,
});

export type CharacterUpdateType = Partial<CharacterInsertType>;
export const charactersUpdateSchema = createUpdateSchema(characters)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
