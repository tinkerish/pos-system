import { renderHook, act, waitFor } from "@testing-library/react";
import { useAuthStore } from "@/store/authStore";

describe("authStore", () => {
  beforeEach(() => {
    // Clear storage and reset store before each test
    localStorage.clear();
    // Reset Zustand state
    useAuthStore.setState({
      role: null,
      hasHydrated: false,
    });
  });

  describe("initial state", () => {
    it("should have initial state with role as null", () => {
      const { result } = renderHook(() => useAuthStore());
      expect(result.current.role).toBeNull();
    });

    it("should have hasHydrated state", () => {
      const { result } = renderHook(() => useAuthStore());
      // hasHydrated will be true after store rehydrates from middleware
      expect(typeof result.current.hasHydrated).toBe("boolean");
    });
  });

  describe("login", () => {
    it("should set admin role", () => {
      const { result } = renderHook(() => useAuthStore());

      act(() => {
        result.current.login("admin");
      });

      expect(result.current.role).toBe("admin");
    });

    it("should set user role", () => {
      const { result } = renderHook(() => useAuthStore());

      act(() => {
        result.current.login("user");
      });

      expect(result.current.role).toBe("user");
    });
  });

  describe("logout", () => {
    it("should clear role on logout", () => {
      const { result } = renderHook(() => useAuthStore());

      act(() => {
        result.current.login("admin");
      });

      expect(result.current.role).toBe("admin");

      act(() => {
        result.current.logout();
      });

      expect(result.current.role).toBeNull();
    });
  });

  describe("setHasHydrated", () => {
    it("should set hasHydrated to true", () => {
      const { result } = renderHook(() => useAuthStore());

      act(() => {
        result.current.setHasHydrated(true);
      });

      expect(result.current.hasHydrated).toBe(true);
    });

    it("should set hasHydrated to false", () => {
      const { result } = renderHook(() => useAuthStore());

      act(() => {
        result.current.setHasHydrated(true);
      });

      expect(result.current.hasHydrated).toBe(true);

      act(() => {
        result.current.setHasHydrated(false);
      });

      expect(result.current.hasHydrated).toBe(false);
    });
  });

  describe("persistence", () => {
    it("should persist auth state to localStorage", async () => {
      const { result } = renderHook(() => useAuthStore());

      act(() => {
        result.current.login("admin");
      });

      await waitFor(() => {
        const stored = localStorage.getItem("auth-storage");
        expect(stored).not.toBeNull();
      });
    });
  });
});
