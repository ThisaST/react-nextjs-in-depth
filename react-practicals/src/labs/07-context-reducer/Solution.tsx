import type { ReactNode } from "react";
import { CartProvider, useCart, type Product } from "./cart";

const catalog: Product[] = [
  { id: 1, name: "Coffee", price: 4 },
  { id: 2, name: "Croissant", price: 3 },
  { id: 3, name: "Juice", price: 5 },
];

function CartBadge() {
  const { count } = useCart(); // ✅ reads straight from the "intercom"
  return <span className="badge">🛒 {count}</span>;
}
function Header() {
  return (
    <div className="row" style={{ justifyContent: "space-between" }}>
      <h3 style={{ margin: 0 }}>☕ Café</h3>
      <CartBadge />
    </div>
  );
}
function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="panel">
      <Header />
      {children}
    </div>
  );
}

function Menu() {
  const { dispatch } = useCart();
  return (
    <div className="grid" style={{ marginTop: 12 }}>
      {catalog.map((p) => (
        <div className="card" key={p.id}>
          <h4>{p.name}</h4>
          <p>${p.price}</p>
          <button onClick={() => dispatch({ type: "add", product: p })}>Add</button>
        </div>
      ))}
    </div>
  );
}

function CartSummary() {
  const { items, total, dispatch } = useCart();
  if (items.length === 0) return <p className="hint">Cart is empty.</p>;
  return (
    <div className="panel">
      <ul className="clean">
        {items.map((i) => (
          <li key={i.id} className="row">
            {i.qty} × {i.name} = ${i.qty * i.price}
            <button onClick={() => dispatch({ type: "remove", id: i.id })}>−</button>
          </li>
        ))}
      </ul>
      <p>
        <strong>Total: ${total}</strong>
      </p>
      <button onClick={() => dispatch({ type: "clear" })}>Clear</button>
    </div>
  );
}

export default function Solution() {
  return (
    <CartProvider>
      <div className="ok">
        ✅ No drilling. Update rules live in a pure <code>cartReducer</code> (see <code>cart.tsx</code> and its test in{" "}
        <code>cart.test.ts</code>).
      </div>
      <Layout>
        <Menu />
      </Layout>
      <CartSummary />
    </CartProvider>
  );
}
