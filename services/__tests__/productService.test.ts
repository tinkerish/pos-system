import { productService } from "@/services/productService";
import { mockProducts } from "@/data/products";

// Mock the products data
jest.mock("@/data/products", () => ({
  mockProducts: [
    {
      id: 1,
      name: "Test Product 1",
      description: "Test Description 1",
      price: 100,
      stock: 10,
      image: "test-image-1.jpg",
    },
    {
      id: 2,
      name: "Test Product 2",
      description: "Test Description 2",
      price: 200,
      stock: 5,
      image: "test-image-2.jpg",
    },
  ],
}));

describe("productService", () => {
  beforeEach(() => {
    // Reset the products array before each test
    jest.resetModules();
  });

  describe("getAll", () => {
    it("should return all products", async () => {
      const products = await productService.getAll();
      expect(products).toHaveLength(mockProducts.length);
      expect(products).toEqual(mockProducts);
    });

    it("should simulate API delay", async () => {
      const startTime = Date.now();
      await productService.getAll();
      const endTime = Date.now();
      expect(endTime - startTime).toBeGreaterThanOrEqual(500);
    });
  });

  describe("create", () => {
    it("should create a new product", async () => {
      const newProduct = {
        id: 3,
        name: "New Product",
        description: "New Product Description",
        price: 300,
        stock: 15,
        image: "new-product.jpg",
      };

      const result = await productService.create(newProduct);
      expect(result).toEqual(newProduct);
    });

    it("should simulate API delay on create", async () => {
      const startTime = Date.now();
      await productService.create({
        id: 4,
        name: "Test",
        description: "Test",
        price: 100,
        stock: 10,
        image: "test.jpg",
      });
      const endTime = Date.now();
      expect(endTime - startTime).toBeGreaterThanOrEqual(300);
    });
  });

  describe("update", () => {
    it("should update an existing product", async () => {
      const updatedProduct = {
        id: 1,
        name: "Updated Product",
        description: "Updated Description",
        price: 150,
        stock: 20,
        image: "updated-image.jpg",
      };

      const result = await productService.update(updatedProduct);
      expect(result).toEqual(updatedProduct);
    });

    it("should simulate API delay on update", async () => {
      const startTime = Date.now();
      await productService.update({
        id: 1,
        name: "Test",
        description: "Test",
        price: 100,
        stock: 10,
        image: "test.jpg",
      });
      const endTime = Date.now();
      expect(endTime - startTime).toBeGreaterThanOrEqual(300);
    });
  });

  describe("delete", () => {
    it("should delete a product", async () => {
      const result = await productService.delete(1);
      expect(result).toBeUndefined();
    });

    it("should simulate API delay on delete", async () => {
      const startTime = Date.now();
      await productService.delete(1);
      const endTime = Date.now();
      expect(endTime - startTime).toBeGreaterThanOrEqual(300);
    });
  });
});
