import { integer, pgTable } from 'drizzle-orm/pg-core';
import { characters } from './characters';
import { socialStatusRankEnum } from './enums';
import { timestamps } from './helpers';

export const characterBasicStats = pgTable('character_basic_stats', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  characterId: integer('character_id')
    .notNull()
    .references(() => characters.id),

  toughnessPoints: integer('toughness_pints').notNull().default(0),
  destinyPoints: integer('destiny_points').notNull().default(0),
  socialStatusPoints: integer('social_status_points').notNull().default(0),
  socialStatusRank: socialStatusRankEnum('social_status_rank')
    .notNull()
    .default('Vogelfreier'),
  movement: integer('movement').notNull().default(0),
  jumpHeight: integer('jump_height').notNull().default(0),
  jumpWidth: integer('jump_width').notNull().default(0),
  throwingDistance: integer('throwing_distance').notNull().default(0),
  initiativeBonus: integer('initiative_bonus').notNull().default(0),

  healthTotal: integer('health_total').notNull().default(0),
  healthCurrently: integer('health_currently').notNull().default(0),
  healthTemp: integer('health_temp'),
  manaTotal: integer('mana_total').notNull().default(0),
  manaCurrently: integer('mana_currently').notNull().default(0),
  manaTemp: integer('mana_temp'),
  focusTotal: integer('focus_total').notNull().default(0),
  focusCurrently: integer('focus_currently').notNull().default(0),
  focusTemp: integer('focus_temp'),
  angerTotal: integer('anger_total').notNull().default(0),
  angerCurrently: integer('anger_currently').notNull().default(0),
  angerTemp: integer('anger_temp'),

  ...timestamps,
});
