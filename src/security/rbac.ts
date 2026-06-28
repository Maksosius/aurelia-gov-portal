import type { Role } from '../types/domain';

export type Permission =
  | 'service:read'
  | 'application:create'
  | 'application:read'
  | 'application:update_status'
  | 'profile:read'
  | 'security:read'
  | 'admin:read'
  | 'admin:write';

const rolePermissions: Record<Role, Permission[]> = {
  guest: ['service:read'],
  citizen: ['service:read', 'application:create', 'application:read', 'profile:read'],
  verified_citizen: ['service:read', 'application:create', 'application:read', 'profile:read'],
  agency_worker: ['service:read', 'application:read', 'application:update_status'],
  admin: ['service:read', 'application:read', 'application:update_status', 'profile:read', 'admin:read', 'admin:write'],
  security_auditor: ['service:read', 'security:read', 'admin:read']
};

export function hasPermission(roles: Role[], permission: Permission): boolean {
  return roles.some((role) => rolePermissions[role].includes(permission));
}

export function requirePermission(roles: Role[], permission: Permission): void {
  if (!hasPermission(roles, permission)) {
    throw new Error('Доступ запрещен.');
  }
}

export function canAccessVerifiedService(roles: Role[]): boolean {
  return roles.includes('verified_citizen') || roles.includes('admin');
}

export function canAccessService(roles: Role[], accessLevel: 'public' | 'authenticated' | 'verified'): boolean {
  if (accessLevel === 'public') {
    return true;
  }

  if (accessLevel === 'authenticated') {
    return roles.some((role) => role !== 'guest');
  }

  return canAccessVerifiedService(roles);
}
