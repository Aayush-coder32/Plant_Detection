import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "../data/translations";

const AppContext = createContext(null);

const SETTINGS_EVENT = "app-settings-sync";

function readStorage(key, fallback) {
  const value = localStorage.getItem(key);
  return value ?? fallback;
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(readStorage("plantvision-theme", "dark"));
  const [language, setLanguage] = useState(readStorage("plantvision-language", "en"));
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    readStorage("plantvision-notifications", "true") === "true"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("plantvision-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("plantvision-language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("plantvision-notifications", String(notificationsEnabled));
  }, [notificationsEnabled]);

  useEffect(() => {
    const listener = (event) => {
      const detail = event.detail || {};
      if (detail.theme) {
        setTheme(detail.theme);
      }
      if (detail.language) {
        setLanguage(detail.language);
      }
      if (typeof detail.notificationsEnabled === "boolean") {
        setNotificationsEnabled(detail.notificationsEnabled);
      }
    };

    window.addEventListener(SETTINGS_EVENT, listener);
    return () => window.removeEventListener(SETTINGS_EVENT, listener);
  }, []);

  const t = (path) => {
    const fallback = path.split(".").reduce((acc, key) => acc?.[key], translations.en);
    return path.split(".").reduce((acc, key) => acc?.[key], translations[language]) ?? fallback ?? path;
  };

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      language,
      setLanguage,
      notificationsEnabled,
      setNotificationsEnabled,
      t,
      settingsEventName: SETTINGS_EVENT,
    }),
    [theme, language, notificationsEnabled]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}

