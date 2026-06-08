import { integer, jsonb, pgTable, text } from 'drizzle-orm/pg-core';
import { user } from './auth';
import { characters } from './characters';
import { campaigns } from './campaigns';
import {
  auditActionTypeEnum,
  AuditActionTypeEnumType,
  auditEntityTypeEnum,
  AuditEntityTypeEnumType,
} from './enums';
import { timestamps } from './helpers';
import { createSchemaFactory } from 'drizzle-zod';

export const auditLogs = pgTable('audit_logs', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),

  userId: text('user_id')
    .notNull()
    .references(() => user.id),
  characterId: integer('character_id').references(() => characters.id),
  campaignId: integer('campaign_id').references(() => campaigns.id),

  actionType: auditActionTypeEnum('action_type').notNull(),
  entityType: auditEntityTypeEnum('entity_type').notNull(),
  entityId: integer('entity_id'),

  changes: jsonb('changes'),
  description: text('description').notNull(),
  ...timestamps,
});

type AuditLogsType = {
  id: number;
  userId: string;
  characterId: number | null;
  campaignId: number | null;
  actionType: AuditActionTypeEnumType;
  entityType: AuditEntityTypeEnumType;
  entityId: number | null;
  changes: Record<string, any> | null;
  description: string;
  createdAt: Date;
  updatedAt: Date | null;
};

const { createSelectSchema, createInsertSchema } = createSchemaFactory({
  coerce: { date: true },
});

export type AuditLogsSelectType = AuditLogsType;
export const auditLogsSelectSchema = createSelectSchema(auditLogs);

export type AuditLogsInsertType = Omit<AuditLogsType, 'id' | 'createdAt' | 'updatedAt'>;
export const auditLogsInsertSchema = createInsertSchema(auditLogs).omit({
  createdAt: true,
  updatedAt: true,
});
