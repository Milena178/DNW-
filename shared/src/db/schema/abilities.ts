import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { characterAbilities } from './characterAbilities';
import { createSchemaFactory } from 'drizzle-zod';
import {
  abilityTypeEnum,
  AbilityTypeEnumType,
  mainAbilitiesEnum,
  MainAbilitiesEnumType,
} from './enums';
import { abilityRequirements } from './abilityRequirements';

export const abilities = pgTable('abilities', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name').notNull().unique(),
  description: varchar('description'),
  parentAbility: mainAbilitiesEnum('parent_ability'),
  abilityType: abilityTypeEnum('ability_type').notNull().default('standard'),
  requirement: integer('requirement').references(() => abilityRequirements.id),

  ...timestamps,
});

type AbilitiesType = {
  id: number;
  name: string;
  description: string | null;
  parentAbility: MainAbilitiesEnumType | null;
  abilityType: AbilityTypeEnumType;
  requirement: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

export const abilitiesRelation = relations(abilities, ({ one, many }) => ({
  characterAbilities: many(characterAbilities),
  abilityRequirements: one(abilityRequirements),
}));

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({
    coerce: { date: true },
  });

export type AbilitiesSelectType = AbilitiesType;
export const abilitiesSelectSchema = createSelectSchema(abilities);

export type AbilitiesInsertType = Omit<AbilitiesType, 'id' | 'createdAt' | 'updatedAt'>;
export const abilitiesInsertSchema = createInsertSchema(abilities).omit({
  createdAt: true,
  updatedAt: true,
});

export type AbilitiesUpdatedType = Partial<AbilitiesInsertType>;
export const abilitiesUpdateSchema = createUpdateSchema(abilities)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
