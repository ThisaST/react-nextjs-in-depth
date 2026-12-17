import Link from "next/link";

const practicals = [
  { href: "/n1-server-components", n: "N1", title: "Server vs Client Components", text: "Who runs where? What ships to the browser?" },
  { href: "/n2-rendering", n: "N2", title: "Rendering strategies", text: "Static, dynamic, and revalidated (ISR) — compare timestamps." },
  { href: "/n3-routing/products", n: "N3", title: "File-based routing", text: "Layouts, dynamic [id] routes, loading.tsx, error.tsx, not-found." },
  { href: "/n4-streaming", n: "N4", title: "Streaming with Suspense", text: "Send the fast parts first, stream slow parts in later." },
  { href: "/n5-server-actions", n: "N5", title: "Server Actions", text: "Mutate data from a form — no API route, no fetch, works without JS." },
  { href: "/api/products", n: "N6", title: "Route Handlers", text: "A JSON API endpoint living next to your pages." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="kicker">Tiqri · Engineering session · Part 4</p>
        <h1>Next.js Practicals</h1>
        <p>
        Next.js = React + a server + a router + a build system. It brings back the MPA's strengths (fast first paint,
        SEO) while keeping the SPA's feel. Each page explains its exercise; the full list is in <code>README.md</code>.
        </p>
      </section>
      <div className="grid">
        {practicals.map((p) => (
          <Link key={p.href} href={p.href} className="card">
            <span className="n">{p.n}</span>
            <h3>{p.title}</h3>
            <p className="hint">{p.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
