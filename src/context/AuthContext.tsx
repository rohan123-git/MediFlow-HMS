import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthUser, UserRole } from '../types';
import { AUTH_USERS, USER_PASSWORDS } from '../mockData';

// ── Simple brute-force protection ───────────────────────────────────────────
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS   = 5 * 60 * 1000; // 5 minutes

interface FailRecord { count: number; lockedUntil: number | null }

function getFailRecord(email: string): FailRecord {
  try {
    const raw = sessionStorage.getItem(`mf_fail_${email}`);
    return raw ? JSON.parse(raw) : { count: 0, lockedUntil: null };
  } catch {
    return { count: 0, lockedUntil: null };
  }
}

function setFailRecord(email: string, rec: FailRecord) {
  sessionStorage.setItem(`mf_fail_${email}`, JSON.stringify(rec));
}

function clearFailRecord(email: string) {
  sessionStorage.removeItem(`mf_fail_${email}`);
}

// ── Constant-time string compare (prevents timing attacks) ──────────────────
function safeCompare(a: string, b: string): boolean {
  if (a.length !== b.length) {
    // still iterate so timing is similar
    let diff = 0;
    for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// ── Types ───────────────────────────────────────────────────────────────────
interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => { success: boolean; error?: string; lockedFor?: number };
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// ── Provider ────────────────────────────────────────────────────────────────
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      // Use sessionStorage so session ends when browser tab closes
      const raw = sessionStorage.getItem('mediflow_session');
      if (!raw) return null;
      const parsed: { user: AuthUser; exp: number } = JSON.parse(raw);
      // 8-hour session expiry
      if (Date.now() > parsed.exp) { sessionStorage.removeItem('mediflow_session'); return null; }
      return parsed.user;
    } catch { return null; }
  });

  // Persist session
  useEffect(() => {
    if (user) {
      const payload = { user, exp: Date.now() + 8 * 60 * 60 * 1000 };
      sessionStorage.setItem('mediflow_session', JSON.stringify(payload));
    } else {
      sessionStorage.removeItem('mediflow_session');
    }
  }, [user]);

  const login = useCallback((email: string, password: string) => {
    const normalEmail = email.trim().toLowerCase();

    // 1. Lockout check
    const rec = getFailRecord(normalEmail);
    if (rec.lockedUntil && Date.now() < rec.lockedUntil) {
      const remaining = Math.ceil((rec.lockedUntil - Date.now()) / 60000);
      return {
        success: false,
        error: `Account temporarily locked. Try again in ${remaining} minute${remaining !== 1 ? 's' : ''}.`,
        lockedFor: rec.lockedUntil - Date.now(),
      };
    }

    // 2. Find user
    const found = AUTH_USERS.find(u => u.email.toLowerCase() === normalEmail);
    if (!found) {
      // Don't reveal whether email exists — same error as wrong password
      const next: FailRecord = { count: (rec.count || 0) + 1, lockedUntil: null };
      setFailRecord(normalEmail, next);
      return { success: false, error: 'Invalid email or password.' };
    }

    // 3. Password check (constant-time)
    const expected = USER_PASSWORDS[found.id];
    if (!expected || !safeCompare(password, expected)) {
      const count = (rec.count || 0) + 1;
      const lockedUntil = count >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : null;
      setFailRecord(normalEmail, { count, lockedUntil });
      const remaining = MAX_ATTEMPTS - count;
      if (lockedUntil) {
        return { success: false, error: 'Too many failed attempts. Account locked for 5 minutes.' };
      }
      return {
        success: false,
        error: `Invalid email or password.${remaining <= 2 ? ` ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.` : ''}`,
      };
    }

    // 4. Success
    clearFailRecord(normalEmail);
    setUser(found);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem('mediflow_session');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
