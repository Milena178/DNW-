import { varchar, integer, pgTable, text, numeric } from 'drizzle-orm/pg-core';
import { materials } from './materials';
import { rarityEnum } from './enums';
import { timestamps } from './helpers';
import { weapons } from './weapons';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';
import z from 'zod';

export const meeleWeapons = pgTable('meele_weapons', {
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

  averageDamage: numeric('average_damage', { precision: 6, scale: 1 }).notNull(),
  craftingChallenge: integer('crafting_challenge').notNull(),
  craftingChallengeWithFinese: integer('crafting_challenge_with_finese').notNull(),

  ...timestamps,
});

export const relation = relations(meeleWeapons, ({ many }) => ({
  materials: many(materials),
  weapons: many(weapons),
}));

const { createSelectSchema, createInsertSchema } = createSchemaFactory({
  coerce: { date: true },
});

export const meeleWeaponsSelectSchema = createSelectSchema(meeleWeapons);
export type MeeleWeaponsSelectType = z.infer<typeof meeleWeaponsSelectSchema>;

export const meeleWeaponsInsertSchema = createInsertSchema(meeleWeapons).omit({
  createdAt: true,
  updatedAt: true,
});
export type MeeleWeaponsInserType = z.infer<typeof meeleWeaponsInsertSchema>;
