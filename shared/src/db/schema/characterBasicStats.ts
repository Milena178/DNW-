import { integer, pgTable } from 'drizzle-orm/pg-core';
import { characters } from './characters';
import { socialStatusRankEnum, SocialStatusRankEnumType } from './enums';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';

export const characterBasicStats = pgTable('character_basic_stats', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  characterId: integer('character_id')
    .notNull()
    .references(() => characters.id, { onDelete: 'cascade' }),

  toughnessPoints: integer('toughness_points').notNull().default(0),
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

export const relation = relations(characterBasicStats, ({ one }) => ({
  characters: one(characters),
}));

type CharacterBasicStatsType = {
  id: number;
  characterId: number;
  toughnessPoints: number;
  destinyPoints: number;
  socialStatusPoints: number;
  socialStatusRank: SocialStatusRankEnumType;
  movement: number;
  jumpHeight: number;
  jumpWidth: number;
  throwingDistance: number;
  initiativeBonus: number;
  healthTotal: number;
  healthCurrently: number;
  healthTemp: number | null;
  manaTotal: number;
  manaCurrently: number;
  manaTemp: number | null;
  focusTotal: number;
  focusCurrently: number;
  focusTemp: number | null;
  angerTotal: number;
  angerCurrently: number;
  angerTemp: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({
    coerce: { date: true },
  });

export type CharacterBasicStatsSelectType = CharacterBasicStatsType;
export const characterBasicStatsSelectSchema = createSelectSchema(characterBasicStats);

export type CharacterBasicStatsInsertType = Omit<
  CharacterBasicStatsType,
  'id' | 'createdAt' | 'updatedAt'
>;
export const characterBasicStatsInsertSchema = createInsertSchema(
  characterBasicStats
).omit({
  createdAt: true,
  updatedAt: true,
});

export type CharacterBasicStatsUpdateType = Partial<CharacterBasicStatsInsertType>;
export const characterBasicStatsUpdateSchema = createUpdateSchema(characterBasicStats)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
