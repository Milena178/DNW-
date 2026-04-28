import { date, integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { languageEnum, occupationEnum, raceEnum, religionEnum, sexEnum } from './enums';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod';
import { charactersToCampaigns } from './charactersToCampaigns';

export const characters = pgTable('characters', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name', { length: 256 }).notNull(),
  level: integer('level').default(1).notNull(),
  player: varchar('player', { length: 256 }).notNull(),

  sex: sexEnum('sex').notNull(),
  age: integer('age').notNull(),
  relativeAge: integer('relative_age'),
  height: integer('height'),
  maritalStatus: text('marital_status'),
  religion: religionEnum('religion').default('none').notNull(),
  languages: languageEnum('languages').array().default(['common']),
  birthDate: date('birth_date').defaultNow(),
  ageStrength: integer('age_strength').default(1),
  race: raceEnum('race').notNull(),
  occupation: occupationEnum('occupation').default('none').notNull(),

  ...timestamps,
});

export const relation = relations(characters, ({ many }) => ({
  charactersToCampaigns: many(charactersToCampaigns),
}));

export const charactersSelectSchema = createSelectSchema(characters);
export const charactersInsertSchema = createInsertSchema(characters, {
  level: schema => schema.positive().int().default(1),
  age: schema => schema.positive().int(),
}).omit({ createdAt: true, updatedAt: true });
export const charactersUpdateSchema = createUpdateSchema(characters, {
  level: schema => schema.positive().int(),
  age: schema => schema.positive().int(),
})
  .omit({ createdAt: true, updatedAt: true })
  .partial();
