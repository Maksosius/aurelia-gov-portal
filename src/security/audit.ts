import type { AuditLog, Severity } from '../types/domain';

export function createAuditEvent(actor: string, action: string, risk: Severity = 'Low'): AuditLog {
  return {
    id: `audit-${Date.now()}`,
    actor,
    action,
    createdAt: new Date().toISOString(),
    risk
  };
}
