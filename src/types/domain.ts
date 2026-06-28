export type Role =
  | 'guest'
  | 'citizen'
  | 'verified_citizen'
  | 'agency_worker'
  | 'admin'
  | 'security_auditor';

export type VerificationStatus = 'unverified' | 'pending' | 'verified';
export type AccessLevel = 'public' | 'authenticated' | 'verified';
export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';
export type RequestStatus =
  | 'Черновик'
  | 'Отправлено'
  | 'На рассмотрении'
  | 'Требуются дополнительные документы'
  | 'Одобрено'
  | 'Отклонено'
  | 'Завершено';

export interface CitizenProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  citizenId: string;
  roles: Role[];
  verificationStatus: VerificationStatus;
}

export interface Service {
  id: string;
  category: string;
  title: string;
  description: string;
  processingTime: string;
  cost: string;
  accessLevel: AccessLevel;
  documents: string[];
}

export interface ApplicationRecord {
  id: string;
  serviceId: string;
  serviceTitle: string;
  submittedAt: string;
  status: RequestStatus;
  history: string[];
}

export interface NotificationItem {
  id: string;
  type: 'system' | 'application' | 'security' | 'government';
  title: string;
  body: string;
  createdAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  agency: string;
  publishedAt: string;
  tags: string[];
  summary: string;
  body: string;
}

export interface SecurityFinding {
  id: string;
  severity: Severity;
  title: string;
  recommendation: string;
}

export interface SecurityModule {
  id: string;
  title: string;
  description: string;
  status: 'Готов' | 'Плановая проверка' | 'Требует внимания';
  lastRun: string;
  issues: number;
  checks: string[];
  findings: SecurityFinding[];
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  createdAt: string;
  risk: Severity;
}
