import type { Severity } from '../types/domain';

export function StatusBadge({ label, severity }: { label: string; severity?: Severity }) {
  const className = severity ? `badge severity-${severity.toLowerCase()}` : 'badge';
  return <span className={className}>{label}</span>;
}
