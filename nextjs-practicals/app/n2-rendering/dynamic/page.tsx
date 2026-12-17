import { headers } from "next/headers";

// Reading request-time data (headers / cookies / searchParams) opts the route into dynamic rendering.
export default async function DynamicPage() {
  const h = await headers();
  const ua = h.get("user-agent") ?? "unknown";

  return (
    <section className="panel server">
      <h1>👨‍🍳 Dynamic (per request)</h1>
      <p>
        Rendered at: <time>{new Date().toISOString()}</time>
      </p>
      <p>
        Your user-agent: <code>{ua.slice(0, 60)}…</code>
      </p>
      <p className="hint">New HTML on every refresh — perfect for personalised pages, costs server work every time.</p>
    </section>
  );
}
