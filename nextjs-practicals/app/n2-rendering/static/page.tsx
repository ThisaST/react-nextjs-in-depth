// No dynamic APIs (cookies, headers, searchParams, connection) → Next renders this ONCE at build time.
export default function StaticPage() {
  return (
    <section className="panel server">
      <h1>📰 Static</h1>
      <p>
        Rendered at: <time>{new Date().toISOString()}</time>
      </p>
      <p className="hint">In production this timestamp never changes until the next deploy. Served from the CDN edge.</p>
    </section>
  );
}
