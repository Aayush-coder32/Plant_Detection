import { useEffect, useState } from "react";
import api from "../api/client";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";

export default function SettingsPage() {
  const { user, updateCurrentUser } = useAuth();
  const { theme, setTheme, language, setLanguage, notificationsEnabled, setNotificationsEnabled, t } = useApp();
  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
  }, [user]);

  const save = async () => {
    setLoading(true);
    setMessage("");

    try {
      const payload = {
        name,
        preferred_language: language,
        dark_mode: theme === "dark",
        notifications_enabled: notificationsEnabled,
      };
      const { data } = await api.put("/profile", payload);
      updateCurrentUser(data.user);
      setMessage(data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-4xl">
      <p className="text-sm text-slate-500 dark:text-slate-400">Personalization</p>
      <h2 className="mt-2 text-3xl text-slate-900 dark:text-white">Account and workspace settings</h2>
      <div className="mt-8 grid gap-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Profile name</label>
          <input className="input-shell" value={name} onChange={(event) => setName(event.target.value)} />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">{t("common.language")}</label>
          <select className="input-shell" value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>

        <label className="flex items-center justify-between rounded-[1.5rem] bg-slate-100/80 px-4 py-4 dark:bg-white/5">
          <span className="font-semibold text-slate-900 dark:text-white">{t("common.darkMode")}</span>
          <input type="checkbox" checked={theme === "dark"} onChange={(event) => setTheme(event.target.checked ? "dark" : "light")} />
        </label>

        <label className="flex items-center justify-between rounded-[1.5rem] bg-slate-100/80 px-4 py-4 dark:bg-white/5">
          <span className="font-semibold text-slate-900 dark:text-white">{t("common.notifications")}</span>
          <input
            type="checkbox"
            checked={notificationsEnabled}
            onChange={(event) => setNotificationsEnabled(event.target.checked)}
          />
        </label>

        {message && <p className="text-sm text-emerald-600 dark:text-emerald-300">{message}</p>}
        <Button onClick={save} disabled={loading} className="w-full sm:w-auto">
          {loading ? "Saving..." : t("common.save")}
        </Button>
      </div>
    </Card>
  );
}

