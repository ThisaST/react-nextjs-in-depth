import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>🔍 Product not found</h2>
      <p className="hint">Rendered because the page called notFound(). Responds with HTTP 404.</p>
      <Link href="/n3-routing/products">Back to products</Link>
    </div>
  );
}
