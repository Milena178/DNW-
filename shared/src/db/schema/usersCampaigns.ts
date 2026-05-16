import { integer, pgTable, text } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createSchemaFactory } from 'drizzle-zod';
import { timestamps } from './helpers';
import { campaigns } from './campaigns';
import { user } from './auth';
import { campaignRoleEnum, campaignRoleEnumType } from './enums';

export const usersCampaigns = pgTable('users_campaigns', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),

  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),

  campaignId: integer('campaign_id')
    .notNull()
    .references(() => campaigns.id, { onDelete: 'cascade' }),

  role: campaignRoleEnum('role').notNull().default('player'),

  ...timestamps,
});

export const usersCampaignsRelations = relations(usersCampaigns, ({ one }) => ({
  user: one(user, {
    fields: [usersCampaigns.userId],
    references: [user.id],
  }),
  campaign: one(campaigns, {
    fields: [usersCampaigns.campaignId],
    references: [campaigns.id],
  }),
}));

const { createSelectSchema, createInsertSchema, createUpdateSchema } =
  createSchemaFactory({ coerce: { date: true } });

export type UserCampaignType = {
  id: number;
  userId: string;
  campaignId: number;
  role: campaignRoleEnumType;
  createdAt: Date;
  updatedAt?: Date;
};

export type UserCampaignSelectType = UserCampaignType;
export const userCampaignSelectSchema = createSelectSchema(usersCampaigns);

export type UserCampaignInsertType = Omit<
  UserCampaignType,
  'id' | 'createdAt' | 'updatedAt'
>;
export const userCampaignInsertSchema = createInsertSchema(usersCampaigns).omit({
  createdAt: true,
  updatedAt: true,
});

export type UserCampaignUpdateType = Partial<UserCampaignInsertType>;
export const userCampaignUpdateSchema = createUpdateSchema(usersCampaigns)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
