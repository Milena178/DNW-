import { AuditLogsInsertType } from '@shared/db/schema/auditLogs';
import { AuditActionTypeEnumType, AuditEntityTypeEnumType } from '@shared/index';
import { createAuditLog } from '../db/queries/auditLogsQueries';

type NewAuditDataType = {
  campaignId?: number;
  characterId?: number;
  entityType: AuditEntityTypeEnumType;
  entityId?: number;
  description: string;
  userId: string;
  changes?: Record<string, any>;
};

export const createNewAuditLog = async (
  action: AuditActionTypeEnumType,
  values: NewAuditDataType
) => {
  const { changes, description, entityType, campaignId, characterId, userId, entityId } =
    values;

  const insertData = {
    userId,
    actionType: action,
    entityType,
    entityId: entityId ?? null,
    campaignId: campaignId ?? null,
    characterId: characterId ?? null,
    changes: changes ?? null,
    description,
  } satisfies AuditLogsInsertType;

  const result = await createAuditLog(insertData);

  return result;
};
