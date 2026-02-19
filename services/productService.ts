import { mockProducts } from "@/data/products";
import { Product } from "@/lib/types";

let products = [...mockProducts];

export const productService = {
  getAll: async (): Promise<Product[]> => {
    await new Promise((res) => setTimeout(res, 500)); // simulate API delay
    return products;
  },

  create: async (product: Product): Promise<Product> => {
    await new Promise((res) => setTimeout(res, 300));
    products.push(product);
    return product;
  },

  update: async (updated: Product): Promise<Product> => {
    await new Promise((res) => setTimeout(res, 300));
    products = products.map((p) =>
      p.id === updated.id ? updated : p
    );
    return updated;
  },

  delete: async (id: number): Promise<void> => {
    await new Promise((res) => setTimeout(res, 300));
    products = products.filter((p) => p.id !== id);
  },
};
