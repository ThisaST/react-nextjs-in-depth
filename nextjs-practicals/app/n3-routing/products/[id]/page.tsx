import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

// Pre-render these ids at build time (SSG for dynamic routes). Unknown ids render on demand.
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: p.id }));
}

// Per-page <title>/<meta> for SEO and link previews.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product?.name ?? "Not found", description: product?.description };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  if (id === "boom") throw new Error("Database exploded while loading the product 💥");

  const product = await getProduct(id);
  if (!product) notFound(); // renders the closest not-found.tsx

  return (
    <>
      <Link href="/n3-routing/products">← All products</Link>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>
        <strong>${product.price}</strong>
      </p>
    </>
  );
}
