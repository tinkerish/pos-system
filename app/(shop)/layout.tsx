"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = useAuthStore((state) => state.role);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) return;

    if (role === null) {
      router.replace("/login");
    }
  }, [role, hasHydrated, router]);

  if (!hasHydrated) return null;
  if (role === null) return null;

  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
