"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = useAuthStore((state) => state.role);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) return;

    if (role !== "admin") {
      router.replace("/products");
    }
  }, [role, hasHydrated, router]);

  if (!hasHydrated) return null;

  if (role !== "admin") return null;

  return <>{children}</>;
}
