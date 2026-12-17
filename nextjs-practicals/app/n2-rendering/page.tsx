import Link from "next/link";

export const metadata = { title: "N2 · Rendering strategies" };

const strategies = [
  {
    href: "/n2-rendering/static",
    name: "Static (SSG)",
    analogy: "📰 A printed newspaper — made once at build time, handed to everyone. Fastest, cheapest.",
  },
  {
    href: "/n2-rendering/isr",
    name: "Incremental Static Regeneration (ISR)",
    analogy: "🥐 A bakery that re-bakes the display every 10 seconds. Fast like static, fresh-ish like dynamic.",
  },
  {
    href: "/n2-rendering/dynamic",
    name: "Dynamic (SSR)",
    analogy: "👨‍🍳 Cooked to order — rendered on every request. Always fresh, costs server time per visit.",
  },
];

export default function Page() {
  return (
    <>
      <h1>N2 · Rendering strategies</h1>
      <div className="task">
        <strong>Exercise</strong> (run <code>npm run build &amp;&amp; npm start</code> — dev mode renders everything dynamically!)
        <ol>
          <li>Look at the build output: which routes are marked ○ (static) vs ƒ (dynamic)?</li>
          <li>Open each page and refresh a few times. Which timestamps change? When?</li>
          <li>In <code>static/page.tsx</code>, call <code>await connection()</code>. Rebuild. What changed in the build output?</li>
          <li>Which strategy would you pick for: a blog post, a stock ticker, a product page, a user dashboard?</li>
        </ol>
      </div>
      <div className="grid">
        {strategies.map((s) => (
          <Link key={s.href} href={s.href} className="card">
            <h3>{s.name}</h3>
            <p className="hint">{s.analogy}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
