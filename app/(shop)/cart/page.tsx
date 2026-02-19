"use client";

import { useCartStore } from "@/store/cartStore";
import { useCartTotals } from "@/store/cartStore";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const increaseQty = useCartStore((state) => state.increaseQty);
  const decreaseQty = useCartStore((state) => state.decreaseQty);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const { subtotal, tax, total } = useCartTotals();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black tracking-tight">Cart</h1>
        <p className="mt-2 text-slate-500">Manage your items before checkout</p>
      </div>

      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
            🛒
          </div>
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-slate-500 mb-6">
            Browse products and add something you love.
          </p>
        </div>
      )}

      {items.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-xl border border-slate-200 hover:shadow-sm transition-all"
              >
                <div className="h-24 w-24 rounded-lg bg-slate-100 overflow-hidden">
                  {item.product.image ? (
                    <img
                      src={item.product.image}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-slate-400">
                      No Image
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-lg font-bold">{item.product.name}</h3>
                      <p className="text-sm text-slate-500">
                        ₹{item.product.price}
                      </p>
                    </div>

                    <p className="text-lg font-bold">
                      ₹{item.product.price * item.quantity}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 bg-slate-100 p-1 rounded-lg">
                      <button
                        onClick={() => decreaseQty(item.product.id)}
                        className="h-8 w-8 flex items-center justify-center rounded hover:bg-white"
                      >
                        −
                      </button>

                      <span className="w-6 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.product.id)}
                        className="h-8 w-8 flex items-center justify-center rounded hover:bg-white"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-sm text-slate-400 hover:text-red-500 transition cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b">
                <div className="flex justify-between text-sm text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-black">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-slate-500">
                  <span>Tax (18%)</span>
                  <span className="font-medium text-black">
                    ₹{tax.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-black tracking-tight">
                  ₹{total.toFixed(2)}
                </span>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-md transition cursor-pointer flex items-center justify-center gap-2">
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
