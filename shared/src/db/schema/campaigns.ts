import { integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod';
import { charactersToCampaigns } from './charactersToCampaigns';
import { z } from 'zod';

export const campaigns = pgTable('campaigns', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title').notNull(),
  description: text('description'),

  ...timestamps,
});

export const campaignsRelation = relations(campaigns, ({ many }) => ({
  charactersToCampaigns: many(charactersToCampaigns),
}));

export const campaignSelectSchema = createSelectSchema(campaigns);
export const campaignInsertSchema = createInsertSchema(campaigns).omit({
  createdAt: true,
  updatedAt: true,
});
export const campaignUpdateSchema = createUpdateSchema(campaigns)
  .omit({ createdAt: true, updatedAt: true })
  .partial();

export type CampaignSelectType = z.infer<typeof campaignSelectSchema>;
