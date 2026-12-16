
import { useState } from "react";
import { Settings as SettingsIcon, User, Bell, Shield } from "lucide-react";

function Settings() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@brighttech.com");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account and application preferences.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-6 flex items-center gap-3">
          <User className="text-blue-600" />
          <div>
            <h2 className="font-semibold text-slate-800">Profile Settings</h2>
            <p className="text-xs text-slate-500">Your account information</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <button
            onClick={() => alert("Demo only: Profile settings saved locally.")}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center gap-3">
          <Bell className="text-blue-600" />
          <div>
            <h2 className="font-semibold text-slate-800">Notifications</h2>
            <p className="text-xs text-slate-500">Manage notification preferences</p>
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-sm text-slate-700">
            Enable email notifications
          </span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="h-5 w-5 accent-blue-600"
          />
        </label>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <Shield className="text-blue-600" />
          <div>
            <h2 className="font-semibold text-slate-800">Security</h2>
            <p className="text-xs text-slate-500">
              Account security and access management
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Password management and security controls will be connected to the backend later.
        </p>
      </div>
    </div>
  );
}

export default Settings;
