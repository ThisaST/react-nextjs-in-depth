import { useState } from "react";

type Product = { id: number; name: string; price: number };
type CartItem = Product & { qty: number };

const catalog: Product[] = [
  { id: 1, name: "Coffee", price: 4 },
  { id: 2, name: "Croissant", price: 3 },
  { id: 3, name: "Juice", price: 5 },
];

// 🐛 `cart` is drilled through Layout and Header, which never use it.
function CartBadge({ cart }: { cart: CartItem[] }) {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  return <span className="badge">🛒 {count}</span>;
}
function Header({ cart }: { cart: CartItem[] }) {
  return (
    <div className="row" style={{ justifyContent: "space-between" }}>
      <h3 style={{ margin: 0 }}>☕ Café</h3>
      <CartBadge cart={cart} />
    </div>
  );
}
function Layout({ cart, children }: { cart: CartItem[]; children: React.ReactNode }) {
  return (
    <div className="panel">
      <Header cart={cart} />
      {children}
    </div>
  );
}

function Menu({ onAdd }: { onAdd: (p: Product) => void }) {
  return (
    <div className="grid" style={{ marginTop: 12 }}>
      {catalog.map((p) => (
        <div className="card" key={p.id}>
          <h4>{p.name}</h4>
          <p>${p.price}</p>
          <button onClick={() => onAdd(p)}>Add</button>
        </div>
      ))}
    </div>
  );
}

export default function Exercise() {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Update logic scattered in the component (→ move to a reducer)
  function add(p: Product) {
    setCart((c) =>
      c.some((i) => i.id === p.id) ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...c, { ...p, qty: 1 }],
    );
  }

  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Create <code>CartContext</code> + <code>CartProvider</code> using <code>useReducer</code>.</li>
          <li>Remove the <code>cart</code> prop from <code>Layout</code> and <code>Header</code>.</li>
          <li>Support <code>add</code>, <code>remove</code>, <code>clear</code> actions; show a cart summary with totals.</li>
          <li>Expose a <code>useCart()</code> hook that throws outside the provider.</li>
        </ol>
      </div>
      <Layout cart={cart}>
        <Menu onAdd={add} />
      </Layout>
    </>
  );
}
