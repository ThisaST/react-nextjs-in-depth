import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { RenderCount } from "../../lib/RenderCount";
import { catalog, type CartItem, type Product } from "./catalog";

// 🐛 A "global store" built from Context: cart + a kitchen queue that changes every 1.5 s.
type Store = {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (id: number) => void;
  clear: () => void;
  inQueue: number;
};
const StoreContext = createContext<Store | null>(null);
function useStore() {
  const s = use(StoreContext);
  if (!s) throw new Error("useStore must be used inside <StoreProvider>");
  return s;
}

function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [inQueue, setInQueue] = useState(3);
  useEffect(() => {
    const id = setInterval(() => setInQueue((q) => (q + 1) % 9), 1500);
    return () => clearInterval(id);
  }, []);

  const add = (p: Product) =>
    setItems((c) =>
      c.some((i) => i.id === p.id) ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...c, { ...p, qty: 1 }],
    );
  const remove = (id: number) =>
    setItems((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0));
  const clear = () => setItems([]);

  // 🐛 Every tick of the kitchen rebuilds this value → every component below re-renders.
  return <StoreContext value={{ items, add, remove, clear, inQueue }}>{children}</StoreContext>;
}

function KitchenBadge() {
  const { inQueue } = useStore();
  return (
    <span className="badge">
      👩‍🍳 {inQueue} in the kitchen <RenderCount />
    </span>
  );
}

function CartBadge() {
  const { items } = useStore();
  return (
    <span className="badge lime">
      🛒 {items.reduce((n, i) => n + i.qty, 0)} <RenderCount />
    </span>
  );
}

function MenuItem({ product }: { product: Product }) {
  const { add } = useStore(); // only needs `add`… but re-renders on every kitchen tick
  return (
    <div className="card">
      <h4>
        {product.emoji} {product.name} <RenderCount />
      </h4>
      <p>${product.price}</p>
      <button className="primary" onClick={() => add(product)}>
        Add
      </button>
    </div>
  );
}

function CartSummary() {
  const { items, remove, clear } = useStore();
  if (items.length === 0) return <p className="hint">Cart is empty. Add something from the menu.</p>;
  return (
    <div className="panel">
      <h3>
        Your order <RenderCount />
      </h3>
      <ul className="clean">
        {items.map((i) => (
          <li key={i.id} className="row">
            {i.qty} × {i.emoji} {i.name} = ${i.qty * i.price}
            <button onClick={() => remove(i.id)}>−</button>
          </li>
        ))}
      </ul>
      <div className="row">
        <strong>Total: ${items.reduce((n, i) => n + i.qty * i.price, 0)}</strong>
        <button onClick={clear}>Clear</button>
      </div>
    </div>
  );
}

export default function Exercise() {
  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Watch the ⟳ counters: every menu card re-renders each time the kitchen queue changes.</li>
          <li>
            Create <code>useCartStore</code> with Zustand&apos;s <code>create</code> (items, <code>add</code>,{" "}
            <code>remove</code>, <code>clear</code>) and a separate <code>useKitchenStore</code>.
          </li>
          <li>
            Read slices with selectors: <code>useCartStore((s) =&gt; s.add)</code>, a <code>selectCount</code> for the
            badge. Delete <code>StoreProvider</code>: a store needs no provider.
          </li>
          <li>
            Wrap the store in <code>persist</code> so a page refresh keeps the cart, and write a{" "}
            <code>checkoutSummary()</code> that reads the store with <code>getState()</code>, outside React.
          </li>
          <li>Run <code>npm test</code>: make the store tests pass. Compare with <code>store.ts</code>.</li>
        </ol>
      </div>
      <StoreProvider>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h3 style={{ margin: 0 }}>☕ Tiqri Café</h3>
          <div className="row">
            <KitchenBadge />
            <CartBadge />
          </div>
        </div>
        <div className="grid">
          {catalog.map((p) => (
            <MenuItem key={p.id} product={p} />
          ))}
        </div>
        <CartSummary />
      </StoreProvider>
    </>
  );
}
