import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as authApi from "../api/auth";
import { clearStoredToken, getStoredToken, saveToken } from "../api/http";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(getStoredToken());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const profile = await authApi.fetchCurrentUser(token);
        setUser(normalizeProfile(profile));
      } catch (err) {
        console.warn("[team1] Failed to restore session", err);
        handleLogout();
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const normalizeProfile = (profile) => {
    if (!profile) return null;
    const roleFromArray = Array.isArray(profile.roles) ? profile.roles[0]?.code || profile.roles[0]?.role : undefined;
    return {
      id: profile.id,
      email: profile.email || profile.username,
      name: profile.name || profile.full_name || profile.email,
      role: profile.role_code || profile.role || roleFromArray || "user",
      raw: profile,
    };
  };

  const handleLogout = () => {
    clearStoredToken();
    setUser(null);
    setToken("");
  };

  const login = async (email, password) => {
    setError("");
    try {
      const authResult = await authApi.login(email, password);
      if (!authResult?.access_token) {
        throw new Error("Токен буцаасангүй. Нууц үгээ шалгана уу.");
      }
      saveToken(authResult.access_token, authResult.refresh_token);
      setToken(authResult.access_token);
      const profile = await authApi.fetchCurrentUser(authResult.access_token);
      setUser(normalizeProfile(profile));
      return true;
    } catch (err) {
      console.error("[team1] Login failed", err);
      setError(err.message || "Нэвтрэхэд алдаа гарлаа.");
      handleLogout();
      return false;
    }
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      error,
      login,
      logout: handleLogout,
    }),
    [user, token, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
