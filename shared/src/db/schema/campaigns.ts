import { integer, pgTable, text, varchar, boolean } from 'drizzle-orm/pg-core';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';
import { charactersToCampaigns } from './charactersToCampaigns';
import { usersCampaigns } from './usersCampaigns';
import { z } from 'zod';
import { CampaignRoleEnumType } from './enums';

export const campaigns = pgTable('campaigns', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title').notNull(),
  description: text('description'),
  image: text('image'),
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
  description?: string | null;
  image?: string | null;
  isArchived: boolean;
  createdAt: Date;
  updatedAt?: Date;
};

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({
    coerce: { date: true },
  });

export const campaignSelectSchema = createSelectSchema(campaigns, {
  image: z.string().nullable().optional(),
});

export const campaignWithRoleSchema = campaignSelectSchema.extend({
  userRole: z.enum(['player', 'dm']).optional(),
});

export type CampaignSelectType = CampaignType & {
  userRole?: CampaignRoleEnumType;
};

export type CampaignInsertType = Omit<CampaignType, 'id' | 'createdAt' | 'updatedAt'>;
export const campaignInsertSchema = createInsertSchema(campaigns, {
  title: z
    .string()
    .min(3, 'Der Titel muss mindestens 3 Zeichen lang sein.')
    .max(100, 'Der Titel darf maximal 100 Zeichen lang sein.'),
}).omit({
  createdAt: true,
  updatedAt: true,
});

export type CampaignUpdateType = Partial<CampaignInsertType>;
export const campaignUpdateSchema = createUpdateSchema(campaigns)
  .omit({ createdAt: true, updatedAt: true })
  .partial();

export type CreateCampaignPayload = {
  title: string;
  description?: string;
  image?: File;
};
export type UpdateCampaignPayload = {
  title: string;
  description?: string;
  image?: File | null;
};

export type CreateCampaignResult =
  | { success: true; data: CampaignSelectType }
  | { success: false; message: string };
