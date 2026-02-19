"use client";

import { useEffect, useState, useMemo } from "react";
import { useProductStore } from "@/store/productStore";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  const { products, loading, error, fetchProducts } = useProductStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      return product.name.toLowerCase().includes(search.toLowerCase());
    });
  }, [products, search]);

  return (
    <main className="flex-1 max-w-350 mx-auto w-full px-4 md:px-10 py-8">
      <div className="mb-10 space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black tracking-tight">
            High-Performance Gear
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl">
            Upgrade your workspace with our curated collection of
            professional-grade tech peripherals.
          </p>
        </div>


        <div className="w-full">
          <div className="flex w-full rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-center pl-5 text-slate-400">
              🔍
            </div>
            <input
              type="text"
              placeholder="Search for wireless mouse, mechanical keyboard..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white focus:ring-0 px-4 py-3 text-lg outline-none"
            />
          </div>
        </div>
      </div>

      {loading && <p className="text-slate-500">Loading products...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && filteredProducts.length === 0 && (
        <p className="text-slate-500">No products found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
