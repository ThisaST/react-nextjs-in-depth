import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem, Product } from "./catalog";

// A Zustand store = state + the functions that change it, living OUTSIDE React.
// Components subscribe with a selector and re-render only when THAT slice changes.
export type CartState = {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (id: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (product) =>
        set((s) => ({
          items: s.items.some((i) => i.id === product.id)
            ? s.items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
            : [...s.items, { ...product, qty: 1 }],
        })),
      remove: (id) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "tiqri-cafe-cart", // localStorage key: the cart survives a refresh
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }), // persist data, never functions
    },
  ),
);

// Selectors: small pure functions. Returning a number or an existing reference keeps re-renders minimal.
export const selectCount = (s: CartState) => s.items.reduce((n, i) => n + i.qty, 0);
export const selectTotal = (s: CartState) => s.items.reduce((n, i) => n + i.qty * i.price, 0);
export const selectQtyOf = (id: number) => (s: CartState) => s.items.find((i) => i.id === id)?.qty ?? 0;

// Outside React: no hooks needed. Analytics, websockets, tests and plain functions can read or write the store.
export function checkoutSummary() {
  const s = useCartStore.getState();
  return `${selectCount(s)} items · $${selectTotal(s)}`;
}

// A second, unrelated store. Small stores per concern, like small contexts per concern.
type KitchenState = { inQueue: number; tick: () => void };
export const useKitchenStore = create<KitchenState>()((set) => ({
  inQueue: 3,
  tick: () => set((s) => ({ inQueue: (s.inQueue + 1) % 9 })),
}));
