"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useProductStore } from "@/store/productStore";
import { Product } from "@/lib/types";
import ProductForm from "@/components/ProductForm";

export default function AdminPage() {
  const { products, loading, error, fetchProducts, deleteProduct } =
    useProductStore();

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight">
          Product Management
        </h1>
        <p className="text-slate-500 mt-1">
          Add, update, and manage your inventory items efficiently.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <ProductForm
            editingProduct={editingProduct}
            setEditingProduct={setEditingProduct}
          />
        </div>

        <div className="lg:col-span-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold">Inventory Overview</h2>
            </div>

            {loading && <p className="p-6">Loading...</p>}
            {error && <p className="p-6 text-red-500">{error}</p>}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-right uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {products.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold">{product.name}</div>
                        <div className="text-xs text-slate-500">
                          ID: {product.id}
                        </div>
                      </td>

                      <td className="px-6 py-4 font-semibold">
                        ₹{product.price}
                      </td>

                      <td className="px-6 py-4">
                        {product.stock > 10 ? (
                          <span className="px-2 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-700">
                            {product.stock} In Stock
                          </span>
                        ) : product.stock > 0 ? (
                          <span className="px-2 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-700">
                            {product.stock} Low Stock
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs font-bold rounded-full bg-rose-100 text-rose-700">
                            Out of Stock
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setEditingProduct(product)}
                            className="px-3 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600 transition cursor-pointer"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {products.length === 0 && !loading && (
              <div className="p-12 text-center text-slate-400">
                No products found.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
