"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const login = useAuthStore((state) => state.login);
  const authRole = useAuthStore((state) => state.role);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  const [selectedRole, setSelectedRole] = useState<"admin" | "user">("user");

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
    router.replace("/products");
  };

  useEffect(() => {
    if (!hasHydrated) return;

    if (authRole) {
      router.replace("/products");
    }
  }, [authRole, hasHydrated, router]);

  if (!hasHydrated) return null;

  if (authRole) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-110">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary/10 p-3 rounded-xl mb-4">
            <span className="material-symbols-outlined text-primary text-4xl">
              shopping_basket
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Portal</h1>
          <p className="text-slate-500 mt-1">
            Manage your experience with ease
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-8">
          <div className="mb-8">
            <div className="flex h-11 items-center justify-center rounded-lg bg-background-light p-1">
              <button
                type="button"
                onClick={() => setSelectedRole("user")}
                aria-pressed={selectedRole === "user"}
                aria-label="Sign in as Customer"
                className={`flex grow items-center justify-center rounded-md px-2 text-sm font-semibold transition-all cursor-pointer ${
                  selectedRole === "user"
                    ? "bg-white shadow-sm text-primary"
                    : "text-slate-500"
                }`}
              >
                <span className="flex items-center gap-2" aria-hidden="true">
                  <span className="material-symbols-outlined text-lg">
                    person
                  </span>
                  Customer
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole("admin")}
                aria-pressed={selectedRole === "admin"}
                aria-label="Sign in as Administrator"
                className={`flex grow items-center justify-center rounded-md px-2 text-sm font-semibold transition-all cursor-pointer ${
                  selectedRole === "admin"
                    ? "bg-white shadow-sm text-primary"
                    : "text-slate-500"
                }`}
              >
                <span className="flex items-center gap-2" aria-hidden="true">
                  <span className="material-symbols-outlined text-lg">
                    admin_panel_settings
                  </span>
                  Administrator
                </span>
              </button>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-sm text-slate-500">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl"
                  aria-hidden="true"
                >
                  mail
                </span>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  <span
                    className="material-symbols-outlined text-xl"
                    aria-hidden="true"
                  >
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-slate-600">
                Remember me for 30 days
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              Sign in
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
