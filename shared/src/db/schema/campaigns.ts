import { integer, pgTable, text, varchar, boolean } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';
import { charactersToCampaigns } from './charactersToCampaigns';
import { usersCampaigns } from './usersCampaigns';

export const campaigns = pgTable('campaigns', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title').notNull(),
  description: text('description'),
  isArchived: boolean('is_archived').default(false).notNull(),

  ...timestamps,
});

export const campaignsRelation = relations(campaigns, ({ many }) => ({
  charactersToCampaigns: many(charactersToCampaigns),
  usersCampaigns: many(usersCampaigns),
}));

export type CampaignType = {
  id: number;
  title: string;
  description?: string;
  isArchived: boolean;
  createdAt: Date;
  updatedAt?: Date;
};

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({
    coerce: { date: true },
  });

export type CampaignSelectType = CampaignType;
export const campaignSelectSchema = createSelectSchema(campaigns);

export type CampaignInsertType = Omit<CampaignType, 'id' | 'createdAt' | 'updatedAt'>;
export const campaignInsertSchema = createInsertSchema(campaigns).omit({
  createdAt: true,
  updatedAt: true,
});

export type CampaignUpdateType = Partial<CampaignInsertType>;
export const campaignUpdateSchema = createUpdateSchema(campaigns)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
