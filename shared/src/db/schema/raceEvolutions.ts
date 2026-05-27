import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';

export const raceEvolutions = pgTable('race_evolutions', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  evolutionLevel: integer('evolution_level').notNull(),
  evolutionRace: varchar('evolution_race').notNull(),
  firstTalent: varchar('first_talent'),
  secondTalent: varchar('second_talent'),

  ...timestamps,
});
