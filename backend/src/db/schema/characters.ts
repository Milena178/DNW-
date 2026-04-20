import { date, integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { languageEnum, occupationEnum, raceEnum, religionEnum, sexEnum } from './enums';
import { campaigns } from './campaigns';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod';

export const characters = pgTable('characters', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name', { length: 256 }).notNull(),
  level: integer('level').default(1).notNull(),
  player: varchar('player', { length: 256 }).notNull(),
  campaigns: integer('campaigns').references(() => campaigns.id, { onDelete: 'cascade' }),

  sex: sexEnum().notNull(),
  age: integer('age').notNull(),
  relativeAge: integer('relative_age'),
  height: integer('height'),
  maritalStatus: text('marital_status'),
  religion: religionEnum().default('none').notNull(),
  languages: languageEnum().array().notNull(),
  birthDate: date('birth_date').defaultNow().notNull(),
  ageStrength: integer('age_strength').default(1),
  race: raceEnum('race').notNull(),
  occupation: occupationEnum('occupation').default('none').notNull(),

  ...timestamps,
});

export const relation = relations(characters, ({ many }) => ({
  campaigns: many(campaigns),
}));

export const characterSelectSchema = createSelectSchema(characters);
export const characterInsertSchema = createInsertSchema(characters, {
  level: schema => schema.positive().int().default(1),
  age: schema => schema.positive().int(),
});
export const characterUpdateSchema = createUpdateSchema(characters, {
  level: schema => schema.positive().int(),
  age: schema => schema.positive().int(),
});
