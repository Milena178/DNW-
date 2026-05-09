import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { abilityConditionTypeEnum, AbilityConditionTypeEnumType } from './enums';
import { abilities } from './abilities';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';

export const abilityRequirements = pgTable('ability_requirements', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  conditionType: abilityConditionTypeEnum('condition_type').notNull(),
  minLevel: integer('min_level'),
  requiredTalent: varchar('required_talent'), // will be replaced with talent table ref
  requiredAbility: varchar('required_ability'), // maybe change to enum value??
  requiredScore: integer('required_score'),

  ...timestamps,
});

export const abilityRequirementsRelation = relations(abilityRequirements, ({ many }) => ({
  abilities: many(abilities),
}));

type AbilityRequirementsType = {
  id: number;
  conditionType: AbilityConditionTypeEnumType;
  minLevel: number | null;
  requiredTalent: string | null;
  requiredAbility: string | null;
  requiredScore: number | null;
  createdAt: Date;
  updatedAt: Date | null;
};

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({
    coerce: { date: true },
  });

export type AbilityRequirementsSelectType = AbilityRequirementsType;
export const abilityRequirementsSelectSchema = createSelectSchema(abilityRequirements);

export type AbilityRequirementsInsertType = Omit<
  AbilityRequirementsType,
  'id' | 'createdAt' | 'updatedAt'
>;
export const abilityRequirementsInsertSchema = createInsertSchema(
  abilityRequirements
).omit({
  createdAt: true,
  updatedAt: true,
});

export type AbilityRequirementUpdateType = Partial<AbilityRequirementsInsertType>;
export const abilityRequirementsUpdateSchema = createUpdateSchema(abilityRequirements)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
