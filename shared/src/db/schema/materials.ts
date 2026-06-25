import { boolean, integer, numeric, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import {
  materialoccurranceEnum,
  materialTypeEnum,
  rarityEnum,
  temperatureEnum,
} from './enums';
import { timestamps } from './helpers';
import { createSchemaFactory } from 'drizzle-zod';
import z from 'zod';
import { relations } from 'drizzle-orm';
import { meeleWeapons } from './meeleWeapons';
import { rangeWeapons } from './rangeWeapons';

export const materials = pgTable('materials', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name').notNull().unique(),
  type: materialTypeEnum('type').notNull(),
  rarity: rarityEnum('rarity').notNull().default('common'),

  isMagic: boolean('is_magic').notNull().default(false),
  price: varchar('price').notNull().default('0'),
  inventorySpace: integer('inventory_space').notNull().default(0),

  occurranceType: materialoccurranceEnum('occurrance_type').array().notNull(),
  occurranceTemperature: temperatureEnum('occurrance_temperature').array().notNull(),
  occurranceLocations: varchar('occurrance_locations').notNull().default('Überall'),

  // weapon stats
  weaponStrengthmelee: numeric('weapon_strength_melee', { precision: 4, scale: 3 }),
  weaponEffectmelee: text('weapon_effect_melee'),
  weaponStrengthRange: numeric('weapon_strength_range', { precision: 4, scale: 3 }),
  weaponEffectRange: text('weapon_effect_range'),

  // shield and armor stats
  defenceStrength: numeric('defence_strength', { precision: 4, scale: 3 }),
  magicDefenceStrength: numeric('magic_defence_strength', { precision: 4, scale: 3 }),
  generalStrength: integer('general_strength'),
  armorEffect: text('armor_effect'),
  shieldEffect: text('shield_effect'),

  description: text('description').notNull(),
  imageLink: varchar('image_link'),

  ...timestamps,
});

export const materialRelation = relations(materials, ({ many }) => ({
  meeleWeapons: many(meeleWeapons),
  rangeWeapons: many(rangeWeapons),
}));

const { createSelectSchema, createInsertSchema } = createSchemaFactory({
  coerce: { date: true },
});

export const materialSelectSchema = createSelectSchema(materials);
export type MaterialSelectType = z.infer<typeof materialSelectSchema>;

export const materialInsertSchema = createInsertSchema(materials).omit({
  createdAt: true,
  updatedAt: true,
});
export type MaterialInsertType = z.infer<typeof materialInsertSchema>;
