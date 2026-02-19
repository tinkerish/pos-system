import { render, screen } from "@testing-library/react";
import { useAuthStore } from "@/store/authStore";
import Navbar from "@/components/Navbar";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
  usePathname: () => "/products",
}));

jest.mock("@/store/authStore");

const mockUseAuthStore = useAuthStore as jest.MockedFunction<
  typeof useAuthStore
>;

describe("Navbar", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render navbar with shop link", () => {
    mockUseAuthStore.mockImplementation((selector) =>
      selector({
        role: "user",
        hasHydrated: true,
        login: jest.fn(),
        logout: jest.fn(),
        setHasHydrated: jest.fn(),
      }),
    );

    render(<Navbar />);

    expect(screen.getByText("Shop")).toBeInTheDocument();
  });

  it("should render Products link", () => {
    mockUseAuthStore.mockImplementation((selector) =>
      selector({
        role: "user",
        hasHydrated: true,
        login: jest.fn(),
        logout: jest.fn(),
        setHasHydrated: jest.fn(),
      }),
    );

    render(<Navbar />);

    expect(screen.getByText("Products")).toBeInTheDocument();
  });

  it("should render Cart link", () => {
    mockUseAuthStore.mockImplementation((selector) =>
      selector({
        role: "user",
        hasHydrated: true,
        login: jest.fn(),
        logout: jest.fn(),
        setHasHydrated: jest.fn(),
      }),
    );

    render(<Navbar />);

    expect(screen.getByText("Cart")).toBeInTheDocument();
  });

  it("should show Admin link only for admin role", () => {
    mockUseAuthStore.mockImplementation((selector) =>
      selector({
        role: "admin",
        hasHydrated: true,
        login: jest.fn(),
        logout: jest.fn(),
        setHasHydrated: jest.fn(),
      }),
    );

    render(<Navbar />);

    expect(screen.getByText("Admin")).toBeInTheDocument();
  });

  it("should not show Admin link for user role", () => {
    mockUseAuthStore.mockImplementation((selector) =>
      selector({
        role: "user",
        hasHydrated: true,
        login: jest.fn(),
        logout: jest.fn(),
        setHasHydrated: jest.fn(),
      }),
    );

    render(<Navbar />);

    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
  });

  it("should render logout button", () => {
    mockUseAuthStore.mockImplementation((selector) =>
      selector({
        role: "user",
        hasHydrated: true,
        login: jest.fn(),
        logout: jest.fn(),
        setHasHydrated: jest.fn(),
      }),
    );

    render(<Navbar />);

    expect(screen.getByText("Logout")).toBeInTheDocument();
  });
});
