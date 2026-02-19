import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "@/components/ProductCard";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/lib/types";

jest.mock("@/store/cartStore");

const mockUseCartStore = useCartStore as jest.MockedFunction<
  typeof useCartStore
>;

describe("ProductCard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    description: "This is a test product",
    price: 999,
    stock: 5,
    image: "https://example.com/product.jpg",
  };

  it("should render product name", () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
  });

  it("should render product description", () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("This is a test product")).toBeInTheDocument();
  });

  it("should render product price", () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("₹999")).toBeInTheDocument();
  });

  it("should render stock information when in stock", () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("Stock: 5")).toBeInTheDocument();
  });

  it("should show out of stock message when stock is 0", () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    const outOfStockProduct = { ...mockProduct, stock: 0 };

    render(<ProductCard product={outOfStockProduct} />);

    expect(screen.getByText("Out of Stock")).toBeInTheDocument();
  });

  it("should call addToCart when add button is clicked", async () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} />);

    const addButton = screen.getByRole("button", {
      name: /Add Test Product to cart/i,
    });
    await user.click(addButton);

    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });

  it("should render product image", () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    render(<ProductCard product={mockProduct} />);

    const image = screen.getByAltText("Test Product - Product image");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", mockProduct.image);
  });

  it("should disable add button when out of stock", () => {
    const mockAddToCart = jest.fn();
    mockUseCartStore.mockImplementation((selector) =>
      selector({
        items: [],
        addToCart: mockAddToCart,
        increaseQty: jest.fn(),
        decreaseQty: jest.fn(),
        removeFromCart: jest.fn(),
        clearCart: jest.fn(),
      }),
    );

    const outOfStockProduct = { ...mockProduct, stock: 0 };

    render(<ProductCard product={outOfStockProduct} />);

    const addButton = screen.getByRole("button", {
      name: /Test Product is out of stock/i,
    });
    expect(addButton).toBeDisabled();
  });
});
