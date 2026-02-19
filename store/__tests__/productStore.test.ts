import { renderHook, act, waitFor } from "@testing-library/react";
import { useProductStore } from "@/store/productStore";
import { productService } from "@/services/productService";
import { Product } from "@/lib/types";

jest.mock("@/services/productService");

const mockProductService = productService as jest.Mocked<typeof productService>;

describe("productStore", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    // Reset product store state
    useProductStore.setState({
      products: [],
      loading: false,
      error: null,
    });
  });

  const mockProducts: Product[] = [
    {
      id: 1,
      name: "Product 1",
      description: "Description 1",
      price: 100,
      stock: 10,
      image: "image1.jpg",
    },
    {
      id: 2,
      name: "Product 2",
      description: "Description 2",
      price: 200,
      stock: 5,
      image: "image2.jpg",
    },
  ];

  describe("initial state", () => {
    it("should have initial state", () => {
      const { result } = renderHook(() => useProductStore());
      expect(result.current.products).toEqual([]);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });

  describe("fetchProducts", () => {
    it("should fetch all products successfully", async () => {
      mockProductService.getAll.mockResolvedValue(mockProducts);

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.fetchProducts();
      });

      expect(result.current.products).toEqual(mockProducts);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it("should set loading state while fetching", async () => {
      mockProductService.getAll.mockImplementation(
        () =>
          new Promise((resolve) =>
            setTimeout(() => resolve(mockProducts), 100),
          ),
      );

      const { result } = renderHook(() => useProductStore());

      act(() => {
        result.current.fetchProducts();
      });

      expect(result.current.loading).toBe(true);

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
    });

    it("should handle fetch error", async () => {
      const errorMessage = "Fetch failed";
      mockProductService.getAll.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.fetchProducts();
      });

      expect(result.current.error).toBe("Failed to fetch products");
      expect(result.current.products).toEqual([]);
      expect(result.current.loading).toBe(false);
    });
  });

  describe("createProduct", () => {
    it("should create a new product", async () => {
      const newProduct: Product = {
        id: 3,
        name: "Product 3",
        description: "Description 3",
        price: 300,
        stock: 15,
        image: "image3.jpg",
      };

      mockProductService.create.mockResolvedValue(newProduct);
      mockProductService.getAll.mockResolvedValue([
        ...mockProducts,
        newProduct,
      ]);

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.createProduct(newProduct);
      });

      expect(mockProductService.create).toHaveBeenCalledWith(newProduct);
      expect(result.current.products).toContainEqual(newProduct);
      expect(result.current.error).toBeNull();
    });

    it("should handle create error", async () => {
      const newProduct: Product = {
        id: 3,
        name: "Product 3",
        description: "Description 3",
        price: 300,
        stock: 15,
        image: "image3.jpg",
      };

      mockProductService.create.mockRejectedValue(new Error("Create failed"));

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.createProduct(newProduct);
      });

      expect(result.current.error).toBe("Failed to create product");
      expect(result.current.loading).toBe(false);
    });
  });

  describe("updateProduct", () => {
    it("should update an existing product", async () => {
      const updatedProduct: Product = {
        id: 1,
        name: "Updated Product",
        description: "Updated Description",
        price: 150,
        stock: 20,
        image: "updated-image.jpg",
      };

      mockProductService.update.mockResolvedValue(updatedProduct);
      mockProductService.getAll.mockResolvedValue([
        updatedProduct,
        mockProducts[1],
      ]);

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.updateProduct(updatedProduct);
      });

      expect(mockProductService.update).toHaveBeenCalledWith(updatedProduct);
      expect(result.current.error).toBeNull();
    });

    it("should handle update error", async () => {
      const updatedProduct = mockProducts[0];

      mockProductService.update.mockRejectedValue(new Error("Update failed"));

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.updateProduct(updatedProduct);
      });

      expect(result.current.error).toBe("Failed to update product");
      expect(result.current.loading).toBe(false);
    });
  });

  describe("deleteProduct", () => {
    it("should delete a product", async () => {
      mockProductService.delete.mockResolvedValue(undefined);
      mockProductService.getAll.mockResolvedValue([mockProducts[1]]);

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.deleteProduct(1);
      });

      expect(mockProductService.delete).toHaveBeenCalledWith(1);
      expect(result.current.error).toBeNull();
    });

    it("should handle delete error", async () => {
      mockProductService.delete.mockRejectedValue(new Error("Delete failed"));

      const { result } = renderHook(() => useProductStore());

      await act(async () => {
        await result.current.deleteProduct(1);
      });

      expect(result.current.error).toBe("Failed to delete product");
      expect(result.current.loading).toBe(false);
    });
  });
});
