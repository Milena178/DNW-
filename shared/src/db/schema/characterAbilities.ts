import { integer, pgTable } from 'drizzle-orm/pg-core';
import { characters } from './characters';
import { abilities } from './abilities';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';

export const characterAbilities = pgTable('character_abilities', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  characterId: integer('character_id')
    .notNull()
    .references(() => characters.id, { onDelete: 'cascade' }),
  abilityId: integer('ability_id')
    .notNull()
    .references(() => abilities.id),
  initialValue: integer('initial_value').notNull().default(0),
  increment: integer('increment').notNull().default(0),
  temporaryModifier: integer('temporary_modifier').notNull().default(0),
  totalValue: integer('total_value').notNull().default(0),

  ...timestamps,
});

type CharacterAbilitiesType = {
  id: number;
  characterId: number;
  abilityId: number;
  initialValue: number;
  increment: number;
  temporaryModifier: number;
  totalValue: number;
  createdAt: Date;
  updatedAt: Date | null;
};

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

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({
    coerce: { date: true },
  });

export type CharacterAbilitiesSelectType = CharacterAbilitiesType;
export const characterAbilitiesSelectSchema = createSelectSchema(characterAbilities);

export type CharacterAbilitiesInsertType = Omit<
  CharacterAbilitiesType,
  'id' | 'createdAt' | 'updatedAt'
>;
export const characterAbilitiesInsertSchema = createInsertSchema(characterAbilities);

export type CharacterAbilitiesUpdateType = Pick<
  CharacterAbilitiesInsertType,
  'increment' | 'temporaryModifier'
>;
export const characterAbilitiesUpdateSchema = createUpdateSchema(characterAbilities);
