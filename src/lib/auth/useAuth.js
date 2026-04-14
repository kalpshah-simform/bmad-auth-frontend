import { useState, useEffect, useCallback } from "react";
import {
  api,
  setTokens,
  clearTokens,
  getAccessToken,
  decodeJwt,
} from "./authClient";

export function useAuth() {
  const [user, setUser] = useState(() => {
    const token = getAccessToken();
    return token ? decodeJwt(token) : null;
  });

  const login = useCallback(async (email, password) => {
    const res = await api.post("auth/login", { email, password });
    const data = res.data;
    setTokens({ token: data.token, refreshToken: data.refreshToken });
    setUser(decodeJwt(data.token));
    return data;
  }, []);

  const register = useCallback(async (email, password, name) => {
    const res = await api.post("auth/register", { email, password, name });
    const data = res.data;
    setTokens({ token: data.token, refreshToken: data.refreshToken });
    setUser(decodeJwt(data.token));
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      const refreshToken = localStorage.getItem("bmad_refresh_token");
      if (refreshToken) await api.post("auth/logout", { refreshToken });
    } catch (e) {
      // ignore
    }
    clearTokens();
    setUser(null);
  }, []);

  useEffect(() => {
    // Sync user state if token changes externally
    const interval = setInterval(() => {
      const token = getAccessToken();
      const decoded = token ? decodeJwt(token) : null;
      setUser((prev) => {
        if (JSON.stringify(prev) !== JSON.stringify(decoded)) return decoded;
        return prev;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return { user, login, register, logout, isAuthenticated: !!user };
}
