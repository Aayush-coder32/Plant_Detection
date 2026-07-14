import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useApp } from "../../context/AppContext";

const pageTitles = {
  "/app/dashboard": "Dashboard",
  "/app/history": "Prediction History",
  "/app/analytics": "Analytics",
  "/app/assistant": "Farmer Assistant",
  "/app/settings": "Settings",
};

const APP_BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=80";

export default function AppShell() {
  const location = useLocation();
  const { setTheme } = useApp();
  const title = pageTitles[location.pathname] || "Plant Vision Detection System";

  useEffect(() => {
    setTheme("light");
  }, [setTheme]);

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(255,248,235,0.34), rgba(247,242,224,0.44)), url("${APP_BACKGROUND_IMAGE}")`,
          backgroundPosition: "center 36%",
          filter: "saturate(1.14) contrast(1.08) brightness(1.02)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(186,230,253,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.12),transparent_30%)]"
      />
      <div className="section-shell relative z-10 flex flex-col gap-6 py-6">
        <Sidebar />
        <main className="min-h-[calc(100vh-3rem)] rounded-[2rem] border border-amber-200/75 bg-[#fff7e8]/70 p-4 shadow-[0_22px_58px_rgba(120,113,108,0.12)] backdrop-blur-md lg:p-6">
          <Topbar title={title} />
          <div className="mt-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
