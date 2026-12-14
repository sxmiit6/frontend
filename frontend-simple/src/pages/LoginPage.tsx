import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { DEMO_ADMIN, DEMO_USER } from "../data/mockData";

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.message || "Login failed");
      return;
    }
    const target = redirectTo || (res.user?.role === "ADMIN" ? "/admin" : "/");
    navigate(target, { replace: true });
  }

  function fillDemo(account: typeof DEMO_USER) {
    setEmail(account.email);
    setPassword(account.password);
    setError("");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Sign In</h1>
        <p className="mt-1 text-sm text-slate-500">Login as a Traveller or Admin.</p>

        {error && (
          <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="traveller@smartbus.in"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Login
          </button>
        </form>

        <div className="mt-3 space-y-2">
          <button
            type="button"
            onClick={() => fillDemo(DEMO_USER)}
            className="w-full rounded-lg border border-slate-300 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Fill Demo User ({DEMO_USER.email} / {DEMO_USER.password})
          </button>
          <button
            type="button"
            onClick={() => fillDemo(DEMO_ADMIN)}
            className="w-full rounded-lg border border-amber-300 bg-amber-50 py-2 text-xs font-medium text-amber-800 hover:bg-amber-100"
          >
            Fill Demo Admin ({DEMO_ADMIN.email} / {DEMO_ADMIN.password})
          </button>
        </div>

        <p className="mt-4 text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-teal-700 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
