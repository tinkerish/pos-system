import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import ProductForm from "@/components/ProductForm";
import { useProductStore } from "@/store/productStore";
import { Product } from "@/lib/types";

jest.mock("@/store/productStore");

const mockUseProductStore = useProductStore as jest.MockedFunction<
  typeof useProductStore
>;

describe("ProductForm", () => {
  const mockCreateProduct = jest.fn().mockResolvedValue(undefined);
  const mockUpdateProduct = jest.fn().mockResolvedValue(undefined);
  const mockDeleteProduct = jest.fn();
  const mockFetchProducts = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseProductStore.mockReturnValue({
      products: [],
      loading: false,
      error: null,
      fetchProducts: mockFetchProducts,
      createProduct: mockCreateProduct,
      updateProduct: mockUpdateProduct,
      deleteProduct: mockDeleteProduct,
    });
  });

  const mockProduct: Product = {
    id: 1,
    name: "Test Product",
    description: "Test Description",
    price: 100,
    stock: 10,
    image: "test.jpg",
  };

  const mockSetEditingProduct = jest.fn();

  it("should render form with title for new product", () => {
    render(
      <ProductForm
        editingProduct={null}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    expect(screen.getByText("Add New Product")).toBeInTheDocument();
  });

  it("should render form with edit title when editing", () => {
    render(
      <ProductForm
        editingProduct={mockProduct}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    expect(screen.getByText("Edit Product")).toBeInTheDocument();
  });

  it("should render all form fields", () => {
    render(
      <ProductForm
        editingProduct={null}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    expect(
      screen.getByPlaceholderText(/e.g. Wireless Headphones/i),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Briefly describe product features/i),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("0.00")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("https://...")).toBeInTheDocument();
  });

  it("should populate form fields when editing", async () => {
    render(
      <ProductForm
        editingProduct={mockProduct}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    await waitFor(() => {
      const nameInput = screen.getByDisplayValue(mockProduct.name);
      expect(nameInput).toBeInTheDocument();
    });
  });

  it("should submit form to create new product", async () => {
    const user = userEvent.setup();
    render(
      <ProductForm
        editingProduct={null}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    const nameInput = screen.getByPlaceholderText(/e.g. Wireless Headphones/i);
    const priceInput = screen.getByPlaceholderText("0.00");
    const stockInput = screen.getAllByPlaceholderText("0")[0];
    const submitButton = screen.getByRole("button", {
      name: /create product/i,
    });

    await user.type(nameInput, "New Product");
    await user.type(priceInput, "150");
    await user.type(stockInput, "20");
    await user.click(submitButton);

    expect(mockCreateProduct).toHaveBeenCalled();
  });

  it("should show cancel button when editing", () => {
    render(
      <ProductForm
        editingProduct={mockProduct}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("should not submit if name is empty", async () => {
    const user = userEvent.setup();
    render(
      <ProductForm
        editingProduct={null}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    const submitButton = screen.getByRole("button", {
      name: /create product/i,
    });
    await user.click(submitButton);

    expect(mockCreateProduct).not.toHaveBeenCalled();
  });

  it("should not submit if price is 0 or negative", async () => {
    const user = userEvent.setup();
    render(
      <ProductForm
        editingProduct={null}
        setEditingProduct={mockSetEditingProduct}
      />,
    );

    const nameInput = screen.getByPlaceholderText(/e.g. Wireless Headphones/i);
    const priceInput = screen.getByPlaceholderText("0.00");
    const submitButton = screen.getByRole("button", {
      name: /create product/i,
    });

    await user.type(nameInput, "Test");
    await user.type(priceInput, "0");
    await user.click(submitButton);

    expect(mockCreateProduct).not.toHaveBeenCalled();
  });
});
