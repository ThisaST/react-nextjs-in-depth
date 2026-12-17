# Next.js Practicals (App Router)

> 🏨 **Analogy:** React is a box of **LEGO bricks**. Next.js is the **whole LEGO city kit**: bricks + roads (routing) +
> a power plant (server) + a factory that pre-builds houses (static generation) + delivery trucks (streaming).

```bash
npm install
npm run dev                    # http://localhost:3000
npm run build && npm start     # REQUIRED for N2 — dev mode renders everything per request
```

Each page shows its own exercise in a yellow box. Summary:

| # | Topic | Files | Key idea |
|---|-------|-------|----------|
| N1 | Server vs Client Components | `app/n1-server-components/` | Server by default; `"use client"` only for interactivity. Server code never ships to the browser. |
| N2 | Rendering strategies | `app/n2-rendering/{static,isr,dynamic}` | SSG (build time) vs ISR (`revalidate`) vs dynamic (per request). |
| N3 | File-based routing | `app/n3-routing/` | Folders = URLs. `layout`, `page`, `[id]`, `loading`, `error`, `not-found`, `generateMetadata`, `generateStaticParams`. |
| N4 | Streaming | `app/n4-streaming/page.tsx` | `<Suspense>` around slow server components → fast first paint, rest streams in. |
| N5 | Server Actions | `app/n5-server-actions/` | `"use server"` functions called from forms. `useActionState`, `revalidatePath`, works without JS. |
| N6 | Route Handlers | `app/api/products/route.ts` | JSON endpoints for webhooks / mobile / third parties. |

## The mental model

```
Request ──► Server Components run (DB, secrets, heavy libs)  ──► HTML streamed to browser (fast paint, SEO ✅)
                     │                                                   │
                     └── RSC payload (serialized tree) ─────────────────►└─► React hydrates ONLY "use client" islands
                                                                              └─► <Link> navigation = SPA feel ✅
```

## Production checklist (Next.js)

- Default to Server Components; push `"use client"` down to the leaves (buttons, forms, widgets).
- Fetch data on the server, in parallel (`Promise.all`), close to where it's used. Avoid request waterfalls.
- Choose the rendering strategy per route: static when you can, dynamic when you must.
- Server Actions are public endpoints: validate input (Zod), check authentication & authorisation inside them.
- Use `import "server-only"` in modules that touch secrets / the DB.
- `next/image`, `next/font`, `metadata` for performance & SEO. Watch Core Web Vitals.
- Secrets in env vars without `NEXT_PUBLIC_` prefix (anything with that prefix is shipped to the browser!).
