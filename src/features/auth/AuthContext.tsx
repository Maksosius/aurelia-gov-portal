import { useEffect, useMemo, useState } from 'react';
import { demoProfile } from '../../data/demoData';
import { checkRateLimit } from '../../security/rateLimit';
import type { CitizenProfile } from '../../types/domain';
import { AuthContext, type AuthContextValue } from './context';

const sessionTtlMs = 30 * 60 * 1000;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<CitizenProfile | null>(null);
  const [sessionExpiresAt, setSessionExpiresAt] = useState<number | null>(null);

  useEffect(() => {
    if (!profile || !sessionExpiresAt) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setProfile(null);
      setSessionExpiresAt(null);
    }, Math.max(sessionExpiresAt - Date.now(), 0));

    return () => window.clearTimeout(timeout);
  }, [profile, sessionExpiresAt]);

  const value = useMemo<AuthContextValue>(
    () => ({
      profile,
      sessionExpiresAt,
      roles: profile?.roles ?? ['guest'],
      login(identifier, password, otp) {
        const limit = checkRateLimit(`login:${identifier.trim().toLowerCase()}`);
        if (!limit.allowed) {
          return {
            ok: false,
            message: `Слишком много попыток. Повторите через ${limit.retryAfterSeconds} сек.`
          };
        }

        if (!identifier || password.length < 12 || !/^[0-9]{6}$/.test(otp)) {
          return { ok: false, message: 'Не удалось подтвердить учетные данные.' };
        }

        setProfile(demoProfile);
        setSessionExpiresAt(Date.now() + sessionTtlMs);
        return { ok: true, message: 'Вход выполнен. Активирована защищенная демо-сессия.' };
      },
      registerDemo(nextProfile) {
        setProfile(nextProfile);
        setSessionExpiresAt(Date.now() + sessionTtlMs);
      },
      logout() {
        setProfile(null);
        setSessionExpiresAt(null);
      }
    }),
    [profile, sessionExpiresAt]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
