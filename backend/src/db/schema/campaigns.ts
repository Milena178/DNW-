import { integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { characters } from './characters';

export const campaigns = pgTable('campaigns', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title').notNull(),
  description: text('description'),

  ...timestamps,
});

export const campaignsRelation = relations(campaigns, ({ many }) => ({
  characters: many(characters),
}));
