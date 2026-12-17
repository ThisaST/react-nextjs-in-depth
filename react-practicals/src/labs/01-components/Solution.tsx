import type { ReactNode } from "react";

const products = [
  { id: 1, name: "Mechanical Keyboard", price: 120 },
  { id: 2, name: "USB-C Cable", price: 12 },
  { id: 3, name: "Desk Lamp", price: 45 },
  { id: 4, name: "4K Monitor", price: 340 },
];

type ProductCardProps = { name: string; price: number };

// A pure function: same props in → same UI out.
function ProductCard({ name, price }: ProductCardProps) {
  const onSale = price < 50;
  return (
    <div className="card">
      <h4>{name}</h4>
      <p>${price}</p>
      {onSale && <span className="badge">🔥 On sale</span>}
    </div>
  );
}

// Composition: Card doesn't know or care WHAT is inside it.
function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default function Solution() {
  return (
    <>
      <div className="ok">
        ✅ Data lives in one array, UI is derived from it. Add a product to the array → the UI follows. That's the
        core idea of React: <strong>UI = f(data)</strong>.
      </div>
      <Card title={`Products (${products.length})`}>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} name={p.name} price={p.price} />
          ))}
        </div>
      </Card>
    </>
  );
}
