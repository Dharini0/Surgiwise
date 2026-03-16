import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { User, Role } from '@/types';
import {
  loginUser, registerUser, loadSession, saveSession, clearSession,
  updateStoredUser, StoredUser
} from '@/lib/auth-store';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role: Role) => Promise<{ ok: boolean; error?: string }>;
  register: (userData: Omit<StoredUser, 'passwordHash' | 'id'> & { password: string }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  updateUser: (changes: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => ({ ok: false }),
  register: async () => ({ ok: false }),
  logout: () => {},
  updateUser: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const session = loadSession();
    if (session) setUser(session);
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string, role: Role) => {
    const result = await loginUser(email, password, role);
    if (result.ok) {
      setUser(result.user);
      saveSession(result.user);
    }
    return result.ok ? { ok: true } : { ok: false, error: result.error };
  }, []);

  const register = useCallback(async (
    userData: Omit<StoredUser, 'passwordHash' | 'id'> & { password: string }
  ) => {
    const withId = {
      ...userData,
      id: `${userData.role}-${Date.now()}`,
    };
    const result = await registerUser(withId);
    if (result.ok) {
      setUser(result.user);
      saveSession(result.user);
    }
    return result.ok ? { ok: true } : { ok: false, error: result.error };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    clearSession();
  }, []);

  const updateUser = useCallback((changes: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...changes };
      saveSession(updated);
      updateStoredUser(prev.id, changes);
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
