import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { characterAbilities } from './characterAbilities';
import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod';

export const abilities = pgTable('abilities', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title').notNull().unique(),
  description: varchar('description'),

  ...timestamps,
});

export const abilitiesRelation = relations(abilities, ({ many }) => ({
  characterAbilities: many(characterAbilities),
}));

export const abilitiesSelectSchema = createSelectSchema(abilities);
export const abilitiesInsertSchema = createInsertSchema(abilities).omit({
  createdAt: true,
  updatedAt: true,
});
export const abilitiesUpdateSchema = createUpdateSchema(abilities)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
