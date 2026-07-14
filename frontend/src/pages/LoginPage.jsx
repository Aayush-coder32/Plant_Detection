import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LOGIN_BACKGROUND_IMAGE =
  "https://png.pngtree.com/thumb_back/fw800/background/20241016/pngtree-sunrise-over-a-river-with-and-mountains-in-the-background-majestic-image_16359863.jpg";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const from = location.state?.from || "/app/dashboard";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back to Plant Vision Detection System"
      subtitle="Sign in to view predictions, analytics, and crop recommendations."
    >
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <input
          className="input-shell"
          placeholder="Email address"
          type="email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          required
        />
        <input
          className="input-shell"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          required
        />
        {error && <p className="text-sm text-rose-500">{error}</p>}
        <button className="btn-primary w-full gap-2" disabled={loading} type="submit">
          {loading ? "Signing in..." : "Sign in"}
          <FiArrowRight />
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
        New here?{" "}
        <Link to="/register" className="font-semibold text-brand-600 dark:text-brand-300">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${LOGIN_BACKGROUND_IMAGE}")`,
          backgroundPosition: "center center",
          filter: "saturate(1.08) contrast(1.05) brightness(1.02)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(248,250,252,0.34)),radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,248,220,0.16),transparent_28%)]"
      />
      <div className="section-shell relative z-10 flex min-h-screen items-center justify-center py-10">
        <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="hidden rounded-[2.5rem] border border-amber-200/80 bg-amber-100/72 p-10 text-slate-900 shadow-[0_28px_70px_rgba(120,113,108,0.14)] backdrop-blur-sm lg:block">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-950">
              AI crop diagnostics
            </p>
            <h1 className="mt-6 text-5xl leading-tight">Faster field decisions with prediction, analytics, and expert-ready reporting.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Built for agritech portfolios, grower operations, and full-stack machine-learning demonstrations that feel deployable from day one.
            </p>
          </div>

          <div className="rounded-[2.5rem] border border-amber-200/80 bg-[#fff8ea]/[0.68] p-8 shadow-[0_32px_80px_rgba(148,163,184,0.16)] backdrop-blur-sm sm:p-10">
            <p className="pill">Secure access</p>
            <h2 className="mt-5 text-4xl text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{subtitle}</p>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
