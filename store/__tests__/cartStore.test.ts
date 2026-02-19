import { renderHook, act, waitFor } from "@testing-library/react";
import { useCartStore, useCartTotals } from "@/store/cartStore";
import { Product } from "@/lib/types";

describe("cartStore", () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset cart store state
    useCartStore.setState({ items: [] });
  });

  const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    description: "Test Description",
    price: 100,
    stock: 10,
    image: "test.jpg",
  };

  const mockProduct2: Product = {
    id: 2,
    name: "Test Product 2",
    description: "Test Description 2",
    price: 200,
    stock: 5,
    image: "test2.jpg",
  };

  describe("initial state", () => {
    it("should have empty items array initially", () => {
      const { result } = renderHook(() => useCartStore());
      expect(result.current.items).toEqual([]);
    });
  });

  describe("addToCart", () => {
    it("should add a new product to cart", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0]).toEqual({
        product: mockProduct,
        quantity: 1,
      });
    });

    it("should increase quantity if product already exists", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
        result.current.addToCart(mockProduct);
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0].quantity).toBe(2);
    });

    it("should not add product with 0 stock", () => {
      const { result } = renderHook(() => useCartStore());
      const outOfStockProduct = { ...mockProduct, stock: 0 };

      act(() => {
        result.current.addToCart(outOfStockProduct);
      });

      expect(result.current.items).toHaveLength(0);
    });

    it("should not exceed product stock", () => {
      const { result } = renderHook(() => useCartStore());
      const limitedProduct = { ...mockProduct, stock: 2 };

      act(() => {
        result.current.addToCart(limitedProduct);
        result.current.addToCart(limitedProduct);
        result.current.addToCart(limitedProduct);
      });

      expect(result.current.items[0].quantity).toBe(2);
    });
  });

  describe("increaseQty", () => {
    it("should increase quantity of product in cart", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
        result.current.increaseQty(mockProduct.id);
      });

      expect(result.current.items[0].quantity).toBe(2);
    });

    it("should not exceed product stock on increase", () => {
      const { result } = renderHook(() => useCartStore());
      const limitedProduct = { ...mockProduct, stock: 2 };

      act(() => {
        result.current.addToCart(limitedProduct);
        result.current.increaseQty(limitedProduct.id);
        result.current.increaseQty(limitedProduct.id);
      });

      expect(result.current.items[0].quantity).toBe(2);
    });
  });

  describe("decreaseQty", () => {
    it("should decrease quantity of product in cart", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
        result.current.addToCart(mockProduct);
        result.current.decreaseQty(mockProduct.id);
      });

      expect(result.current.items[0].quantity).toBe(1);
    });

    it("should remove product when quantity reaches 0", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
        result.current.decreaseQty(mockProduct.id);
      });

      expect(result.current.items).toHaveLength(0);
    });
  });

  describe("removeFromCart", () => {
    it("should remove product from cart", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
        result.current.addToCart(mockProduct2);
      });

      expect(result.current.items).toHaveLength(2);

      act(() => {
        result.current.removeFromCart(mockProduct.id);
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0].product.id).toBe(mockProduct2.id);
    });

    it("should handle removing non-existent product", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
        result.current.removeFromCart(999);
      });

      expect(result.current.items).toHaveLength(1);
    });
  });

  describe("clearCart", () => {
    it("should clear all items from cart", () => {
      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addToCart(mockProduct);
        result.current.addToCart(mockProduct2);
        result.current.clearCart();
      });

      expect(result.current.items).toHaveLength(0);
    });
  });
});

describe("useCartTotals", () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset cart store state
    useCartStore.setState({ items: [] });
  });

  const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    description: "Test Description",
    price: 100,
    stock: 10,
    image: "test.jpg",
  };

  it("should calculate subtotal correctly", () => {
    const { result: storeResult } = renderHook(() => useCartStore());

    act(() => {
      storeResult.current.addToCart(mockProduct);
      storeResult.current.addToCart(mockProduct);
    });

    const { result } = renderHook(() => useCartTotals());
    expect(result.current.subtotal).toBe(200);
  });

  it("should calculate tax as 18% of subtotal", () => {
    const { result: storeResult } = renderHook(() => useCartStore());

    act(() => {
      storeResult.current.addToCart(mockProduct);
    });

    const { result } = renderHook(() => useCartTotals());
    expect(result.current.tax).toBe(18);
  });

  it("should calculate total as subtotal + tax", () => {
    const { result: storeResult } = renderHook(() => useCartStore());

    act(() => {
      storeResult.current.addToCart(mockProduct);
    });

    const { result } = renderHook(() => useCartTotals());
    expect(result.current.total).toBe(118);
  });

  it("should return 0 for empty cart", () => {
    const { result } = renderHook(() => useCartTotals());
    expect(result.current.subtotal).toBe(0);
    expect(result.current.tax).toBe(0);
    expect(result.current.total).toBe(0);
  });
});
