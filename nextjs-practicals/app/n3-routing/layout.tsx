// Nested layout: wraps every page under /n3-routing. It stays mounted while you move between children.
// Folder structure = URL structure:
//   app/n3-routing/products/page.tsx        → /n3-routing/products
//   app/n3-routing/products/[id]/page.tsx   → /n3-routing/products/keyboard

export default function RoutingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h1>N3 · File-based routing</h1>
      <div className="task">
        <strong>Exercise</strong>
        <ol>
          <li>Open a product. Notice <code>loading.tsx</code> shows instantly, then the page streams in.</li>
          <li>Visit <code>/n3-routing/products/nope</code> → <code>not-found.tsx</code>. Visit <code>/n3-routing/products/boom</code> → <code>error.tsx</code>.</li>
          <li>Check the browser tab title on a product page — set by <code>generateMetadata</code>.</li>
          <li>Run <code>npm run build</code>: product pages are pre-rendered thanks to <code>generateStaticParams</code> (●).</li>
          <li>Add a new route <code>/n3-routing/about</code> by creating a folder + <code>page.tsx</code>. That&apos;s it.</li>
        </ol>
      </div>
      <section className="panel">{children}</section>
    </>
  );
}
