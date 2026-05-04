import { integer, pgTable } from 'drizzle-orm/pg-core';
import { characters } from './characters';
import { abilities } from './abilities';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';

export const characterAbilities = pgTable('character_abilities', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  characterId: integer('character_id')
    .notNull()
    .references(() => characters.id),
  abilityId: integer('ability_id')
    .notNull()
    .references(() => abilities.id),
  initialValue: integer('initial_value').notNull().default(0),
  increment: integer('increment').notNull().default(0),
  temporaryModifier: integer('temporary_modifier').notNull().default(0),
  totalValue: integer('total_value').notNull().default(0),

  ...timestamps,
});

export const characterAbilitiesRelation = relations(characterAbilities, ({ one }) => ({
  characters: one(characters, {
    fields: [characterAbilities.characterId],
    references: [characters.id],
  }),
  abilities: one(abilities, {
    fields: [characterAbilities.abilityId],
    references: [abilities.id],
  }),
}));
