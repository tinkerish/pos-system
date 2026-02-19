"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const role = useAuthStore((state) => state.role);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const linkClasses = (path: string) =>
    `text-sm font-medium transition-colors ${
      pathname === path
        ? "text-blue-600 font-semibold"
        : "text-slate-600 hover:text-blue-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link
              href="/products"
              className="text-lg font-bold tracking-tight"
              aria-label="Shop home"
            >
              Shop
            </Link>

            <div className="flex gap-6">
              <Link
                href="/products"
                className={linkClasses("/products")}
                aria-current={pathname === "/products" ? "page" : undefined}
              >
                Products
              </Link>

              <Link
                href="/cart"
                className={linkClasses("/cart")}
                aria-current={pathname === "/cart" ? "page" : undefined}
              >
                Cart
              </Link>

              {role === "admin" && (
                <Link
                  href="/admin"
                  className={linkClasses("/admin")}
                  aria-current={pathname === "/admin" ? "page" : undefined}
                >
                  Admin
                </Link>
              )}
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="text-sm font-medium text-slate-500 hover:text-red-500 transition-colors cursor-pointer"
            aria-label="Logout"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
