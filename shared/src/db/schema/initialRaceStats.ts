import { boolean, integer, pgTable, json } from 'drizzle-orm/pg-core';
import { raceEnum, RaceEnumType } from './enums';
import { timestamps } from './helpers';
import { createSchemaFactory } from 'drizzle-zod';

export const initialRaceStats = pgTable('initial_race_stats', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  race: raceEnum('race').notNull().unique(),
  isPlayable: boolean('is_playable').notNull().default(false),
  socialStatus: integer('social_status').notNull(),
  movement: integer('movement').notNull(),
  height: integer('height').notNull(),
  hasMaxAge: boolean('has_max_age').notNull().default(true),
  maxAge: integer('max_age'),
  rerolls: integer('rerolls').notNull().default(0),
  modifier: json('modifier').notNull().default({ 20: 11 }),
  destinyPoints: integer('destiny_points').notNull().default(0),
  toughnessPoints: integer('toughness_points').notNull().default(0),

  pointsForMainAbilities: integer('points_for_main_abilities'),
  pointsForSubAbilities: integer('points_for_sub_abilities'),

  ...timestamps,
});

type InitialRaceStatsType = {
  id: number;
  race: RaceEnumType;
  isPlayable: boolean;
  socialStatus: number;
  movement: number;
  height: number;
  hasMaxAge: boolean;
  maxAge: number | null;
  rerolls: number;
  modifier: Record<'20' | '30' | '40' | '50' | '60' | '70' | '80', number | undefined>;
  destinyPoints: number;
  toughnessPoints: number;
  pointsForMainAbilities: number | null;
  pointsForSubAbilities: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

const { createSelectSchema } = createSchemaFactory({
  coerce: { date: true },
});

export type InitialRaceStatsSelectType = InitialRaceStatsType;
export const initialRaceStatsSelectSchema = createSelectSchema(initialRaceStats);
