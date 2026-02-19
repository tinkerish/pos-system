import { create } from "zustand";
import { Product } from "@/lib/types";
import { productService } from "@/services/productService";

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  createProduct: (product: Product) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
}
export const useProductStore = create<ProductState>((set) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    try {
      set({ loading: true, error: null });
      const data = await productService.getAll();
      set({ products: data, loading: false });
    } catch (err) {
      set({ error: "Failed to fetch products", loading: false });
    }
  },

  createProduct: async (product) => {
    try {
      set({ loading: true });
      await productService.create(product);
      const data = await productService.getAll();
      set({ products: data, loading: false });
    } catch {
      set({ error: "Failed to create product", loading: false });
    }
  },

  updateProduct: async (product) => {
    try {
      set({ loading: true });
      await productService.update(product);
      const data = await productService.getAll();
      set({ products: data, loading: false });
    } catch {
      set({ error: "Failed to update product", loading: false });
    }
  },

  deleteProduct: async (id) => {
    try {
      set({ loading: true });
      await productService.delete(id);
      const data = await productService.getAll();
      set({ products: data, loading: false });
    } catch {
      set({ error: "Failed to delete product", loading: false });
    }
  },
}));
