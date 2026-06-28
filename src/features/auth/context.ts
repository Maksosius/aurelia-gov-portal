import { createContext } from 'react';
import type { CitizenProfile, Role } from '../../types/domain';

export interface AuthContextValue {
  profile: CitizenProfile | null;
  sessionExpiresAt: number | null;
  roles: Role[];
  login: (identifier: string, password: string, otp: string) => { ok: boolean; message: string };
  registerDemo: (profile: CitizenProfile) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
