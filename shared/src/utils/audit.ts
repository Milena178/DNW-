import { AuditActionTypeEnumType } from '../db/schema/enums';

export const auditActionMessages: Record<AuditActionTypeEnumType, string> = {
  CHARACTER_CREATED: 'Charakter "{characterName}" von {userName} erstellt',

  CHARACTER_DELETED: 'Charakter "{characterName}" wurde von {userName} gelöscht',

  ABILITY_CHANGED:
    '{option} Wert von Fähigkeit "{abilityName}" von {oldValue} auf {newValue} geändert (Charakter: {characterName})',

  BASIC_STAT_CHANGED:
    '{stat} des Charakters "{characterName}" von {oldValue} auf {newValue} geändert',
};

export const buildAuditMessage = (
  type: AuditActionTypeEnumType,
  data: Record<string, any>
) => {
  let msg = auditActionMessages[type];
  Object.entries(data).forEach(([key, value]) => {
    msg = msg.replace(`{${key}}`, String(value));
  });

  return msg;
};
