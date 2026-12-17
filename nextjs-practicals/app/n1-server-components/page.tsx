import { getProducts } from "@/lib/db";
import { LikeButton } from "./LikeButton";

export const metadata = { title: "N1 · Server vs Client Components" };

// ✅ A Server Component (the default in the app/ directory).
//    - Runs ONLY on the server (at build or request time).
//    - Can be async and talk to the DB / secrets directly.
//    - Its code is NEVER sent to the browser → zero JS for this part.
export default async function Page() {
  const products = await getProducts(); // direct "DB" call, no API, no useEffect
  const secret = process.env.SECRET_API_KEY ?? "(set SECRET_API_KEY to see it never leaks)";

  console.log("👋 I run on the SERVER. Look in your terminal, not the browser console.");

  return (
    <>
      <h1>N1 · Server vs Client Components</h1>

      <div className="task">
        <strong>Exercise</strong>
        <ol>
          <li>Find the <code>console.log</code> above — where does it print? Terminal or browser?</li>
          <li>Open DevTools → Sources. Search for <code>getProducts</code>. It is not there. Why?</li>
          <li>Try adding <code>useState</code> to this file. Read the error. Then read <code>LikeButton.tsx</code>.</li>
          <li>Pass a function as a prop from this page to <code>LikeButton</code>. Why does it fail? (Props must be serializable.)</li>
          <li>Put <code>&quot;use client&quot;</code> at the top of this page — then try <code>import &quot;@/lib/db&quot;</code>. Read the <code>server-only</code> error.</li>
        </ol>
      </div>

      <section className="panel server">
        <h3>
          Product list <span className="tag server">SERVER COMPONENT</span>
        </h3>
        <p className="hint">
          Rendered on the server. Secret visible only here on the server side: <code>{secret.slice(0, 4)}…</code>
        </p>
        <ul>
          {products.map((p) => (
            <li key={p.id} style={{ marginBottom: 8 }}>
              {p.name} — ${p.price}{" "}
              {/* 🏝️ A client "island" inside server-rendered HTML. Only its JS ships. */}
              <LikeButton productName={p.name} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
