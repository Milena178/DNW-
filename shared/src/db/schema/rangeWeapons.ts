import { integer, numeric, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { rarityEnum } from './enums';
import { weapons } from './weapons';
import { materials } from './materials';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';
import z from 'zod';

export const rangeWeapons = pgTable('range_weapons', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name').notNull().unique(),
  rarity: rarityEnum('rarity').notNull().default('common'),

  weapon: integer('base_weapon')
    .notNull()
    .references(() => weapons.id, { onDelete: 'cascade' }),
  material: integer('material_id')
    .notNull()
    .references(() => materials.id, { onDelete: 'cascade' }),

  inventorySpace: integer('inventory_space').notNull().default(1),
  price: varchar('price').notNull().default('0'),
  description: text('description').notNull(),

  damage: varchar('damage').notNull(),
  magicalDamage: varchar('magical_damage'),
  range: integer('range'),
  weaponEffects: text('weapon_effects'),

  tpk: numeric('tpk', { precision: 2, scale: 1 }).notNull(),
  craftingChallenge: integer('crafting_challenge').notNull(),
  craftingChallengeWithFinese: integer('crafting_challenge_with_finese').notNull(),

  ...timestamps,
});

export const relation = relations(rangeWeapons, ({ many }) => ({
  materials: many(materials),
  weapons: many(weapons),
}));

const { createSelectSchema, createInsertSchema } = createSchemaFactory({
  coerce: { date: true },
});

export const rangeWeaponsSelectSchema = createSelectSchema(rangeWeapons);
export type RangeWeaponsSelectType = z.infer<typeof rangeWeaponsSelectSchema>;

export const rangeWeaponsInsertSchema = createInsertSchema(rangeWeapons).omit({
  createdAt: true,
  updatedAt: true,
});
export type RangeWeaponsInserType = z.infer<typeof rangeWeaponsInsertSchema>;
