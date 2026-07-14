import { FiMoon, FiSun } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";

export default function Topbar({ title }) {
  const { user } = useAuth();
  const { theme, setTheme } = useApp();

  return (
    <header className="flex flex-col gap-4 rounded-[2rem] border border-sky-200/85 bg-sky-100/76 p-4 shadow-[0_18px_44px_rgba(125,211,252,0.14)] backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-white/72 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
          Field-ready intelligence
        </p>
        <h1 className="mt-3 text-3xl text-slate-900">{title}</h1>
        <p className="mt-2 text-sm text-slate-700">
          Monitor plant health, explain disease patterns, and act earlier with AI-assisted recommendations.
        </p>
      </div>

      <div className="flex items-center gap-3 self-start lg:self-auto">
        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-300/80 bg-white/82 text-slate-900 transition hover:bg-white"
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>
        <div className="rounded-2xl border border-sky-300/80 bg-white/82 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Signed in</p>
          <p className="mt-1 font-semibold text-slate-900">{user?.name ?? "Grower"}</p>
        </div>
      </div>
    </header>
  );
}
