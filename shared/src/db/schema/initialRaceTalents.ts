import { boolean, integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { raceEnum } from './enums';
import { timestamps } from './helpers';

export const initialRaceTalents = pgTable('initial_race_talents', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  race: raceEnum('race').notNull().unique(),
  firstTalent: varchar('first_talent'),
  firstTalentLevel: integer('first_talent_level'),
  secondTalent: varchar('second_talent'),
  secondTalentLevel: integer('second_talent_level'),
  talentPoints: integer('talent_points'),
  hasEvolution: boolean('has_evolution').notNull().default(false),

  ...timestamps,
});
