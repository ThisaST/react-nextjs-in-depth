import Link from "next/link";
import { getProducts } from "@/lib/db";

export const metadata = { title: "Products" };

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <>
      <h2>Products</h2>
      <div className="grid">
        {products.map((p) => (
          <Link key={p.id} href={`/n3-routing/products/${p.id}`} className="card">
            <h3>{p.name}</h3>
            <p className="hint">${p.price}</p>
          </Link>
        ))}
        <Link href="/n3-routing/products/nope" className="card">
          <h3>🚫 Missing product</h3>
          <p className="hint">triggers not-found.tsx</p>
        </Link>
        <Link href="/n3-routing/products/boom" className="card">
          <h3>💥 Broken product</h3>
          <p className="hint">triggers error.tsx</p>
        </Link>
      </div>
    </>
  );
}
