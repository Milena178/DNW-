import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { characterAbilities } from './characterAbilities';
import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod';
import { abilityTypeEnum, mainAbilitiesEnum } from './enums';
import { abilityRequirements } from './abilityrRequirements';

export const abilities = pgTable('abilities', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name').notNull().unique(),
  description: varchar('description'),
  parentAbility: mainAbilitiesEnum('parent_ability'),
  abilityType: abilityTypeEnum('ability_type').notNull().default('standard'),
  requirement: integer('requirement').references(() => abilityRequirements.id),

  ...timestamps,
});

export const abilitiesRelation = relations(abilities, ({ one, many }) => ({
  characterAbilities: many(characterAbilities),
  abilityRequirements: one(abilityRequirements),
}));

export const abilitiesSelectSchema = createSelectSchema(abilities);
export const abilitiesInsertSchema = createInsertSchema(abilities).omit({
  createdAt: true,
  updatedAt: true,
});
export const abilitiesUpdateSchema = createUpdateSchema(abilities)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
