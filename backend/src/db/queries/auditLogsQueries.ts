import { auditLogs, AuditLogsInsertType } from '@shared/db/schema/auditLogs';
import { db } from '..';

export const createAuditLog = async (data: AuditLogsInsertType) => {
  const result = await db.insert(auditLogs).values(data).returning();

  return result;
};
