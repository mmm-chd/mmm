
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { authService } from "@/lib/api/authService";
import { setUnauthorizedHandler } from "@/lib/api/client";

const AuthContext = createContext(null);

const TOKEN_KEY = "terrarium_access_token";
const EXPIRY_KEY = "terrarium_token_expiry";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(EXPIRY_KEY);
    setUser(null);
    setToken(null);
  }, []);

  const logout = useCallback(async () => {
    const savedToken = sessionStorage.getItem(TOKEN_KEY);

    clearSession();

    if (!savedToken) return;

    try {
      await authService.logout(savedToken);
    } catch {
      // Sesi lokal sudah dihapus; kegagalan revoke server tidak boleh menahan logout.
    }
  }, [clearSession]);

  useEffect(() => setUnauthorizedHandler(clearSession), [clearSession]);

  const establishSession = useCallback((data) => {
    if (!data?.token || !data?.user) {
      throw new Error("Response autentikasi tidak valid.");
    }

    sessionStorage.setItem(TOKEN_KEY, data.token);
    sessionStorage.setItem(EXPIRY_KEY, data.expiresAt || "");

    setToken(data.token);
    setUser(data.user);
  }, []);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      try {
        const savedToken = sessionStorage.getItem(TOKEN_KEY);
        const expiry = sessionStorage.getItem(EXPIRY_KEY);

        if (!savedToken) return;

        if (expiry && new Date(expiry).getTime() <= Date.now()) {
          clearSession();
          return;
        }

        const result = await authService.getSession(savedToken);

        if (!active) return;

        if (!result?.user) {
          clearSession();
          return;
        }

        if (
          result.expiresAt &&
          new Date(result.expiresAt).getTime() <= Date.now()
        ) {
          clearSession();
          return;
        }

        setToken(savedToken);
        setUser(result.user);

        if (result.expiresAt) {
          sessionStorage.setItem(EXPIRY_KEY, result.expiresAt);
        }
      } catch {
        if (active) clearSession();
      } finally {
        if (active) setLoading(false);
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, [clearSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        establishSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider.");
  }

  return context;
}
