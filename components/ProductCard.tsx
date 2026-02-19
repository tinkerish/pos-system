"use client";

import { Product } from "@/lib/types";
import { useCartStore } from "@/store/cartStore";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const addToCart = useCartStore((state) => state.addToCart);

  const isOutOfStock = product.stock === 0;

  return (
    <div className="border rounded p-4 flex flex-col gap-2">
      <img
        src={product.image}
        alt={`${product.name} - Product image`}
        className="aspect-square object-contain rounded"
      />

      <h3 className="font-semibold text-base">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.description}</p>

      <p className="font-bold">₹{product.price}</p>

      <p
        className={`text-sm ${
          isOutOfStock ? "text-red-500" : "text-green-600"
        }`}
      >
        {isOutOfStock ? "Out of Stock" : `Stock: ${product.stock}`}
      </p>

      <button
        onClick={() => addToCart(product)}
        disabled={isOutOfStock}
        aria-label={
          isOutOfStock
            ? `${product.name} is out of stock`
            : `Add ${product.name} to cart`
        }
        className={`px-3 py-2 rounded text-white  ${
          isOutOfStock
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 cursor-pointer"
        }`}
      >
        Add to Cart
      </button>
    </div>
  );
}
