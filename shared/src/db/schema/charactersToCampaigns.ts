import { integer, pgTable, primaryKey } from 'drizzle-orm/pg-core';
import { characters } from './characters';
import { campaigns } from './campaigns';
import { relations } from 'drizzle-orm';

export const charactersToCampaigns = pgTable(
  'characters_to_campaigns',
  {
    characterId: integer('character_id')
      .notNull()
      .references(() => characters.id, { onDelete: 'cascade' }),
    campaignId: integer('campaign_id')
      .notNull()
      .references(() => campaigns.id, { onDelete: 'cascade' }),
  },
  table => [primaryKey({ columns: [table.characterId, table.campaignId] })]
);

export const charactersToCampaignsRelation = relations(
  charactersToCampaigns,
  ({ one }) => ({
    characters: one(characters, {
      fields: [charactersToCampaigns.characterId],
      references: [characters.id],
    }),
    campaigns: one(campaigns, {
      fields: [charactersToCampaigns.campaignId],
      references: [campaigns.id],
    }),
  })
);
