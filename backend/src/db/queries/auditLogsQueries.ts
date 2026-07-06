import { auditLogs, AuditLogsInsertType } from '@shared/db/schema/auditLogs';
import { db } from '..';

export const createAuditLog = async (data: AuditLogsInsertType, tx: any = db) => {
  const result = await tx.insert(auditLogs).values(data).returning();

  return result;
};
