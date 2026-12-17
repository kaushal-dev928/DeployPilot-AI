
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Users, Mail, Lock, Building2 } from "lucide-react";
import { hrmsLogin } from "../services/hrmsAuthService";

function HRMSLogin() {
  const [organizationSlug, setOrganizationSlug] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await hrmsLogin({
        organizationSlug: organizationSlug.trim(),
        email: email.trim(),
        password,
      });

      const { token, user } = result.data;

      if (!token || !user) {
        throw new Error("Invalid HRMS login response");
      }

      localStorage.setItem("hrmsToken", token);
      localStorage.setItem("hrmsUser", JSON.stringify(user));

      navigate("/hrms");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "HRMS login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Users size={30} />
          </div>

          <h1 className="text-2xl font-bold text-white">
            DeployPilot HRMS
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Sign in to your HR management workspace
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Organization Slug
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-800 px-3">
              <Building2 size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="your-organization"
                value={organizationSlug}
                onChange={(e) => setOrganizationSlug(e.target.value)}
                required
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-800 px-3">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-800 px-3">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In to HRMS"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          DeployPilot workspace?{" "}
          <Link
            to="/login"
            className="font-semibold text-blue-400 hover:text-blue-300"
          >
            Main Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default HRMSLogin;
