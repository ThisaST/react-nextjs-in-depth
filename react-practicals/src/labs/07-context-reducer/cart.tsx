import { createContext, use, useMemo, useReducer, type ReactNode } from "react";

export type Product = { id: number; name: string; price: number };
export type CartItem = Product & { qty: number };
export type CartAction =
  | { type: "add"; product: Product }
  | { type: "remove"; id: number }
  | { type: "clear" };

// Pure function: no fetches, no Date.now(), no mutation. Trivial to unit-test.
export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "add": {
      const existing = state.find((i) => i.id === action.product.id);
      return existing
        ? state.map((i) => (i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { ...action.product, qty: 1 }];
    }
    case "remove":
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0);
    case "clear":
      return [];
  }
}

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  dispatch: React.Dispatch<CartAction>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  // Stable value: consumers only re-render when `items` actually changes.
  const value = useMemo(
    () => ({
      items,
      dispatch,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
    }),
    [items],
  );

  // React 19: <Context> can be used directly as a provider.
  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const ctx = use(CartContext); // React 19 `use` — same as useContext here, but allowed in conditions
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
