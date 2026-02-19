import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "@/lib/types";

interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  increaseQty: (productId: number) => void;
  decreaseQty: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (product) => {
        const existing = get().items.find(
          (item) => item.product.id === product.id,
        );

        if (existing) {
          if (existing.quantity >= product.stock) return;

          set({
            items: get().items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
        } else {
          if (product.stock === 0) return;

          set({
            items: [...get().items, { product, quantity: 1 }],
          });
        }
      },

      increaseQty: (productId) => {
        set({
          items: get().items.map((item) => {
            if (item.product.id === productId) {
              if (item.quantity >= item.product.stock) return item;
              return { ...item, quantity: item.quantity + 1 };
            }
            return item;
          }),
        });
      },

      decreaseQty: (productId) => {
        set({
          items: get()
            .items.map((item) =>
              item.product.id === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            )
            .filter((item) => item.quantity > 0),
        });
      },

      removeFromCart: (productId) => {
        set({
          items: get().items.filter((item) => item.product.id !== productId),
        });
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",
    },
  ),
);
export const useCartTotals = () => {
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  return { subtotal, tax, total };
};
