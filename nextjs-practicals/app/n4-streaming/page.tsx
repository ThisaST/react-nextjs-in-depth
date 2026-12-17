import { Suspense } from "react";
import { getProduct, getSlowRecommendations, getSlowReviews } from "@/lib/db";

export const metadata = { title: "N4 · Streaming" };

async function Reviews() {
  const reviews = await getSlowReviews(); // 1.2s
  return (
    <section className="panel server">
      <h3>⭐ Reviews (1.2s)</h3>
      <ul>
        {reviews.map((r) => (
          <li key={r.author}>
            <strong>{r.author}:</strong> {r.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

async function Recommendations() {
  const recs = await getSlowRecommendations(); // 2.5s
  return (
    <section className="panel server">
      <h3>🛍️ Recommended (2.5s)</h3>
      <ul>
        {recs.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function Page() {
  const product = await getProduct("keyboard"); // fast (0.3s) — part of the first flush

  return (
    <>
      <h1>N4 · Streaming with Suspense</h1>
      <div className="task">
        <strong>Exercise</strong>
        <ol>
          <li>Reload. The product appears first, then reviews, then recommendations — one HTTP response, streamed.</li>
          <li>Remove both <code>&lt;Suspense&gt;</code> wrappers. Reload. How long until you see <em>anything</em>? (≈2.5s+)</li>
          <li>Wrap both in a single <code>&lt;Suspense&gt;</code>. What changes?</li>
          <li>Bonus: fetch reviews &amp; recommendations in parallel inside one component with <code>Promise.all</code>.</li>
        </ol>
      </div>

      <section className="panel server">
        <h3>{product?.name}</h3>
        <p>{product?.description}</p>
      </section>

      <Suspense fallback={<div className="skeleton" />}>
        <Reviews />
      </Suspense>
      <Suspense fallback={<div className="skeleton" />}>
        <Recommendations />
      </Suspense>
    </>
  );
}
