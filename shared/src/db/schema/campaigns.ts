import { integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';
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

export const campaignSelectSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string().nullable(), 
  
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date().nullable(),
});
export type CampaignType = {
  id: number;
  title: string;
  description?: string;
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

export type CampaignSelectType = z.infer<typeof campaignSelectSchema>;
