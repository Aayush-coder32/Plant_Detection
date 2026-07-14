import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const REGISTER_BACKGROUND_IMAGE = "https://tse2.mm.bing.net/th/id/OIP.DpbvM0jAjCIywfnd6ZrPhAHaE8?r=0&pid=Api&P=0&h=180";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form);
      navigate("/app/dashboard", { replace: true });
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 251, 240, 0.54), rgba(250, 245, 232, 0.62)), url("${REGISTER_BACKGROUND_IMAGE}")`,
          filter: "saturate(1.08) contrast(1.04)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,248,220,0.24),transparent_32%)]"
      />
      <div className="section-shell relative z-10 flex min-h-screen items-center justify-center py-10">
        <div className="surface-panel w-full max-w-3xl rounded-[2.5rem] p-8 sm:p-10">
          <p className="pill">Create your workspace</p>
          <h1 className="mt-5 text-4xl text-slate-900 dark:text-white">Launch your AI-powered plant disease dashboard</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            Register once, then start uploading crop images, reviewing analytics, and sharing treatment reports.
          </p>

          <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <input
              className="input-shell"
              placeholder="Full name"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              required
            />
            <input
              className="input-shell"
              placeholder="Email address"
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
            />
            <div className="md:col-span-2">
              <input
                className="input-shell"
                placeholder="Password"
                type="password"
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                required
              />
            </div>
            {error && <p className="text-sm text-rose-500 md:col-span-2">{error}</p>}
            <button className="btn-primary w-full gap-2 md:col-span-2" disabled={loading} type="submit">
              {loading ? "Creating account..." : "Create account"}
              <FiArrowRight />
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand-600 dark:text-brand-300">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
