import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);

function syncPreferences(user) {
  if (!user) {
    return;
  }

  const theme = user.dark_mode ? "dark" : "light";
  localStorage.setItem("plantvision-theme", theme);
  localStorage.setItem("plantvision-language", user.preferred_language || "en");
  localStorage.setItem("plantvision-notifications", String(user.notifications_enabled ?? true));
  document.documentElement.classList.toggle("dark", theme === "dark");

  window.dispatchEvent(
    new CustomEvent("app-settings-sync", {
      detail: {
        theme,
        language: user.preferred_language || "en",
        notificationsEnabled: user.notifications_enabled ?? true,
      },
    })
  );
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("plantvision-token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("plantvision-user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(Boolean(token) && !user);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    if (user) {
      syncPreferences(user);
      return;
    }

    const bootstrap = async () => {
      try {
        const { data } = await api.get("/profile");
        setUser(data.user);
        localStorage.setItem("plantvision-user", JSON.stringify(data.user));
        syncPreferences(data.user);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, [token]);

  const persistSession = (sessionToken, sessionUser) => {
    setToken(sessionToken);
    setUser(sessionUser);
    localStorage.setItem("plantvision-token", sessionToken);
    localStorage.setItem("plantvision-user", JSON.stringify(sessionUser));
    syncPreferences(sessionUser);
  };

  const login = async (payload) => {
    const { data } = await api.post("/login", payload);
    persistSession(data.token, data.user);
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await api.post("/register", payload);
    persistSession(data.token, data.user);
    return data.user;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("plantvision-token");
    localStorage.removeItem("plantvision-user");
  };

  const refreshProfile = async () => {
    const { data } = await api.get("/profile");
    setUser(data.user);
    localStorage.setItem("plantvision-user", JSON.stringify(data.user));
    syncPreferences(data.user);
    return data.user;
  };

  const updateCurrentUser = (nextUser) => {
    setUser(nextUser);
    localStorage.setItem("plantvision-user", JSON.stringify(nextUser));
    syncPreferences(nextUser);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
      refreshProfile,
      updateCurrentUser,
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

