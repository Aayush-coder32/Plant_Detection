import { FiActivity, FiBarChart2, FiClock, FiLogOut, FiMessageSquare, FiSettings } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";

const items = [
  { to: "/app/dashboard", label: "dashboard", icon: FiActivity },
  { to: "/app/history", label: "history", icon: FiClock },
  { to: "/app/analytics", label: "analytics", icon: FiBarChart2 },
  { to: "/app/assistant", label: "assistant", icon: FiMessageSquare },
  { to: "/app/settings", label: "settings", icon: FiSettings },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const { t } = useApp();

  return (
    <aside className="w-full rounded-[2rem] border border-slate-900/90 bg-black/[0.84] p-4 shadow-[0_24px_60px_rgba(15,23,42,0.28)] backdrop-blur-md lg:flex lg:items-center lg:justify-between lg:gap-6 lg:p-5">
      <Link to="/" className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-lg font-bold text-white">
          PV
        </div>
        <div>
          <p className="font-heading text-xl text-white">{t("brand")}</p>
          <p className="text-sm text-slate-400">AI Crop Diagnostics</p>
        </div>
      </Link>

      <nav className="mt-6 flex flex-wrap gap-2 overflow-x-auto lg:mt-0 lg:flex-1 lg:justify-center">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-w-max items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-sky-600 text-white shadow-[0_12px_28px_rgba(14,165,233,0.28)]"
                  : "text-slate-300 hover:bg-white/[0.08] hover:text-white"
              }`
            }
          >
            <Icon className="text-base" />
            {t(`nav.${label}`)}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={logout}
        className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 lg:mt-0 lg:w-auto"
      >
        <FiLogOut />
        {t("nav.logout")}
      </button>
    </aside>
  );
}
