import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchAdminProfile, loginAdmin as loginAdminApi } from '../services/adminService';

const AuthContext = createContext(null);

const TOKEN_KEY = 'zyranovai_admin_token';

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(true);

  const verifySession = useCallback(async () => {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (!stored) {
      setAdmin(null);
      setLoading(false);
      return;
    }

    try {
      const response = await fetchAdminProfile();
      setAdmin(response.data);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const login = async (credentials) => {
    const response = await loginAdminApi(credentials);
    const { token: jwtToken, admin: adminData } = response.data;
    localStorage.setItem(TOKEN_KEY, jwtToken);
    setToken(jwtToken);
    setAdmin(adminData);
    return adminData;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        isAuthenticated: Boolean(admin && token),
        loading,
        login,
        logout,
        verifySession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
