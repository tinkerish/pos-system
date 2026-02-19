import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  role: "admin" | "user" | null;
  hasHydrated: boolean;
  login: (role: "admin" | "user") => void;
  logout: () => void;
  setHasHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      role: null,
      hasHydrated: false,
      login: (role) => set({ role }),
      logout: () => set({ role: null }),
      setHasHydrated: (value: boolean) => set({ hasHydrated: value }),
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated?.(true);
      },
    },
  ),
);
