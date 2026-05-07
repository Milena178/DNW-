import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { abilityConditionTypeEnum } from './enums';
import { abilities } from './abilities';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';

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
