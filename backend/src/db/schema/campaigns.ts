import { integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { characters } from './characters';
import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod';

export const campaigns = pgTable('campaigns', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title').notNull(),
  description: text('description'),

  ...timestamps,
});

export const campaignsRelation = relations(campaigns, ({ many }) => ({
  characters: many(characters),
}));

export const campaignSelectSchema = createSelectSchema(campaigns);
export const campaignInsertSchema = createInsertSchema(campaigns);
export const campaignUpdateSchema = createUpdateSchema(campaigns);
