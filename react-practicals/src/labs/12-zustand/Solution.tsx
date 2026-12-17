import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { RenderCount } from "../../lib/RenderCount";
import { catalog, type Product } from "./catalog";
import { checkoutSummary, selectCount, selectQtyOf, selectTotal, useCartStore, useKitchenStore } from "./store";

function KitchenBadge() {
  const inQueue = useKitchenStore((s) => s.inQueue); // ✅ the only component that hears the kitchen
  const tick = useKitchenStore((s) => s.tick);
  useEffect(() => {
    const id = setInterval(tick, 1500);
    return () => clearInterval(id);
  }, [tick]);
  return (
    <span className="badge">
      👩‍🍳 {inQueue} in the kitchen <RenderCount />
    </span>
  );
}

function CartBadge() {
  const count = useCartStore(selectCount); // ✅ re-renders only when the number changes
  return (
    <span className="badge lime">
      🛒 {count} <RenderCount />
    </span>
  );
}

function MenuItem({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add); // ✅ actions never change → this card renders once
  const qty = useCartStore(selectQtyOf(product.id)); // …and again only when ITS qty changes
  return (
    <div className="card">
      <h4>
        {product.emoji} {product.name} <RenderCount />
      </h4>
      <p>
        ${product.price} {qty > 0 && <span className="badge">in cart: {qty}</span>}
      </p>
      <button className="primary" onClick={() => add(product)}>
        Add
      </button>
    </div>
  );
}

function CartSummary() {
  // ✅ several values in one subscription: useShallow compares the object field by field
  const { items, remove, clear } = useCartStore(useShallow((s) => ({ items: s.items, remove: s.remove, clear: s.clear })));
  const total = useCartStore(selectTotal);
  const [receipt, setReceipt] = useState("");

  if (items.length === 0) return <p className="hint">Cart is empty. Refresh the page later: a saved cart comes back.</p>;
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
        <strong>Total: ${total}</strong>
        <button onClick={clear}>Clear</button>
        <button className="primary" onClick={() => setReceipt(checkoutSummary())}>
          Checkout
        </button>
        {receipt && <span className="hint">getState() outside React says: {receipt}</span>}
      </div>
    </div>
  );
}

export default function Solution() {
  return (
    <>
      <div className="ok">
        ✅ No provider, no drilling. Each component subscribes to its own slice, the kitchen ticks without
        re-rendering the menu, and the cart survives a refresh (<code>persist</code>). See <code>store.ts</code> and{" "}
        <code>store.test.ts</code>.
      </div>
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
    </>
  );
}
