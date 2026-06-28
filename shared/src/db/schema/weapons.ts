import { integer, numeric, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { baseWeaponTypeEnum, weaponHandlingEnum } from './enums';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { meeleWeapons } from './meeleWeapons';
import { createSchemaFactory } from 'drizzle-zod';
import z from 'zod';
import { rangeWeapons } from './rangeWeapons';

export const weapons = pgTable('weapons', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name').notNull().unique(),
  weaponType: baseWeaponTypeEnum('weapon_type').notNull(),

  inventorySpace: integer('inventory_space').notNull().default(1),
  amountMaterial: integer('amount_material').notNull().default(1),
  craftingModifier: numeric('crafting_modifier', { precision: 3, scale: 1 }).notNull(),

  handling: weaponHandlingEnum('handling'),
  baseRange: integer('base_range'),
  weaponEffect: text('weapon_effect').notNull(),
  hitModifier: numeric('hit_modifier', { precision: 3, scale: 1 }).notNull(),
  description: text('descripion').notNull(),

  ...timestamps,
});

export const relation = relations(weapons, ({ many }) => ({
  meeleWeapons: many(meeleWeapons),
  rangeWeapons: many(rangeWeapons),
}));

const { createSelectSchema, createInsertSchema } = createSchemaFactory({
  coerce: { date: true },
});

export const weaponsSelectSchema = createSelectSchema(weapons);
export type WeaponsSelectType = z.infer<typeof weaponsSelectSchema>;

export const weaponsInsertSchema = createInsertSchema(weapons).omit({
  createdAt: true,
  updatedAt: true,
});
export type WeaponsInserType = z.infer<typeof weaponsInsertSchema>;
