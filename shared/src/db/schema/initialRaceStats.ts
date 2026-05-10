import { boolean, integer, pgTable } from 'drizzle-orm/pg-core';
import { raceEnum } from './enums';
import { timestamps } from './helpers';

export const initialRaceStats = pgTable('initial_race_stats', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  race: raceEnum('race').notNull().unique(),
  isPlayable: boolean('is_playable').notNull().default(false),
  socialStatus: integer('social_status').notNull(),
  movement: integer('movement').notNull(),
  height: integer('height').notNull(),
  hasMaxHeight: boolean('has_max_height').notNull().default(true),
  maxHeight: integer('max_height'),
  rerolls: integer('rerolls').notNull().default(0),
  destinyPoints: integer('destiny_points').notNull().default(0),
  toughnessPoints: integer('toughness_points').notNull().default(0),
  pointsForMainAbilities: integer('points_for_main_abilities'),
  pointsForSubAbilities: integer('points_for_sub_abilities'),

  ...timestamps,
});
