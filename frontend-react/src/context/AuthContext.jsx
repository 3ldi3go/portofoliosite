import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getMe, logout as logoutApi } from '../services/AuthApi.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = niet ingelogd
  const [loading, setLoading] = useState(true);

  // Vraagt de backend wie er is ingelogd (op basis van de cookie)
  const refresh = useCallback(async () => {
    try {
      const data = await getMe();
      setUser(data.ingelogd ? data : null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Bij het laden van de app (en dus ook na een refresh) opnieuw ophalen
  useEffect(() => {
    refresh();
  }, [refresh]);

  const logout = useCallback(async () => {
    try {
      await logoutApi();
      setUser(null);
    } catch (err) {
      await refresh(); // uitloggen mislukt: haal de echte status opnieuw op
      throw err;
    }
  }, [refresh]);

  const value = useMemo(() => {
    const roles = user?.roles ?? [];
    return {
      user,
      loading,
      refresh,
      logout,
      isIngelogd: !!user,
      kanBewerken: roles.includes('Admin') || roles.includes('Editor'),
    };
  }, [user, loading, refresh, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth moet binnen een AuthProvider worden gebruikt.');
  return context;
}