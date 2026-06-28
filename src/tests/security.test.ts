import { describe, expect, it } from 'vitest';
import { validateApplication, validateLogin, validatePassword, validateRegistration } from '../lib/validation';
import { createFormCsrfPair, verifyCsrfToken } from '../security/csrf';
import { validateUploadFile } from '../security/fileUpload';
import { checkRateLimit, resetRateLimits } from '../security/rateLimit';
import { hasPermission } from '../security/rbac';
import { encodeHtml } from '../security/sanitize';

describe('form validation', () => {
  it('accepts a complete registration shape', () => {
    const result = validateRegistration({
      fullName: 'Марина Аурелийская',
      birthDate: '1990-01-01',
      email: 'marina@example.test',
      phone: '+999 100 200 30 40',
      citizenId: 'AUR-2040-1188',
      password: 'StrongPass#2026',
      confirmPassword: 'StrongPass#2026',
      acceptedTerms: true
    });

    expect(result.valid).toBe(true);
  });

  it('rejects weak passwords and incomplete login 2FA', () => {
    expect(validatePassword('short')).toBeTruthy();
    expect(validateLogin({ identifier: 'AUR-2040-1188', password: 'StrongPass#2026', otp: '123' }).valid).toBe(false);
  });

  it('requires application csrf and useful description', () => {
    const result = validateApplication({ serviceId: 'passport-renewal', description: 'too short', csrf: 'bad' });
    expect(result.valid).toBe(false);
    expect(result.errors.csrf).toBeTruthy();
  });

  it('accepts application csrf only when it matches the expected token', () => {
    const csrf = createFormCsrfPair();
    const result = validateApplication({
      serviceId: 'passport-renewal',
      description: 'A complete defensive demo request with enough details.',
      csrf: csrf.submitted,
      expectedCsrf: csrf.expected
    });

    expect(result.valid).toBe(true);
  });
});

describe('security controls', () => {
  it('encodes untrusted text output', () => {
    expect(encodeHtml('<img alt="x">')).toBe('&lt;img alt=&quot;x&quot;&gt;');
  });

  it('compares csrf tokens without accepting mismatches', () => {
    expect(verifyCsrfToken('abcdef', 'abcdef')).toBe(true);
    expect(verifyCsrfToken('abcdef', 'abcdeg')).toBe(false);
  });

  it('limits repeated login attempts', () => {
    resetRateLimits();
    for (let index = 0; index < 5; index += 1) {
      expect(checkRateLimit('login:test').allowed).toBe(true);
    }
    expect(checkRateLimit('login:test').allowed).toBe(false);
  });

  it('enforces RBAC permissions', () => {
    expect(hasPermission(['guest'], 'admin:read')).toBe(false);
    expect(hasPermission(['admin'], 'admin:read')).toBe(true);
    expect(hasPermission(['security_auditor'], 'security:read')).toBe(true);
  });

  it('rejects insecure file uploads', () => {
    const result = validateUploadFile({ name: 'notes.txt', size: 128, type: 'text/plain' } as File);
    expect(result.accepted).toBe(false);
  });

  it('rejects disguised executable file names', () => {
    const result = validateUploadFile({ name: 'document.exe.pdf', size: 128, type: 'application/pdf' } as File);
    expect(result.accepted).toBe(false);
  });
});
