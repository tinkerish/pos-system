"use client";

import { useState, useEffect } from "react";
import { Product } from "@/lib/types";
import { useProductStore } from "@/store/productStore";

interface Props {
  editingProduct: Product | null;
  setEditingProduct: (product: Product | null) => void;
}

export default function ProductForm({
  editingProduct,
  setEditingProduct,
}: Props) {
  const { createProduct, updateProduct, products } = useProductStore();

  const [form, setForm] = useState<Product>({
    id: 0,
    name: "",
    description: "",
    price: 0,
    stock: 0,
    image: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    }
  }, [editingProduct]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "price" || name === "stock" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || form.price <= 0) return;

    if (editingProduct) {
      await updateProduct(form);
      setEditingProduct(null);
    } else {
      const newProduct = {
        ...form,
        id: Date.now(),
      };
      await createProduct(newProduct);
    }

    setForm({
      id: 0,
      name: "",
      description: "",
      price: 0,
      stock: 0,
      image: "",
    });
  };
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-lg font-bold flex items-center gap-2">
          {editingProduct ? "Edit Product" : "Add New Product"}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Product Name <span aria-label="required">*</span>
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Headphones"
            required
            aria-required="true"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Description
          </label>
          <input
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Briefly describe product features..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="price"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Price (₹) <span aria-label="required">*</span>
            </label>
            <input
              id="price"
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
              required
              aria-required="true"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="stock"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Stock <span aria-label="required">*</span>
            </label>
            <input
              id="stock"
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              placeholder="0"
              required
              aria-required="true"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="image"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Image URL
          </label>
          <input
            id="image"
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all shadow-md cursor-pointer"
          >
            {editingProduct ? "Update Product" : "Create Product"}
          </button>
        </div>

        {editingProduct && (
          <button
            type="button"
            onClick={() => {
              setEditingProduct(null);
              setForm({
                id: 0,
                name: "",
                description: "",
                price: 0,
                stock: 0,
                image: "",
              });
            }}
            className="w-full text-sm text-slate-500 hover:text-slate-700 mt-2 cursor-pointer"
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}
