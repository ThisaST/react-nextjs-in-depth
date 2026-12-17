# Lab 09 — Error Boundaries, Suspense & Code Splitting

> ⚡ **Analogy:** An error boundary is a **circuit breaker**. A short circuit in the kitchen trips the kitchen breaker —
> the lights in the living room stay on. Without breakers, one fault blacks out the whole house (white screen).
>
> 🍽️ **Suspense** is a restaurant **"your table is being prepared"** sign: the component says "I'm not ready",
> React shows the nearest fallback until it is.

## Concepts

1. A render error with no boundary **unmounts the entire root** → blank page in production.
2. **Error boundaries** catch errors in rendering/lifecycle of their children. They do **not** catch errors in event
   handlers or async code (use try/catch there, then set state).
3. **Granularity:** one boundary per independent widget/route section, plus one at the top as a last resort.
4. **`lazy(() => import("./X"))` + `<Suspense>`** = code splitting. The chunk downloads only when first rendered.
5. **`use(promise)`** (React 19) lets a component *read* a promise; it suspends until resolved. The promise must be
   created **outside** render (cached), or you'll create a new one every render → infinite loop.

## Exercise

1. Click **Break stocks widget**. The *whole lab* is replaced by the error box. Wrap each widget in its own
   `<ErrorBoundary>` (from `src/lib/ErrorBoundary.tsx`) so only the stocks widget fails.
2. `HeavyChart` is imported eagerly. Make it `lazy()` and wrap it in `<Suspense>`. Open DevTools → Network → JS and
   confirm a new chunk loads only when you click **Show chart**.
3. Bonus: render `<UserCard>` using `use(promise)` inside `<Suspense>` (see Solution).

## Production notes

- Report errors from `componentDidCatch` to Sentry/Datadog with the component stack.
- Next.js gives you this per route: `error.tsx` (boundary) and `loading.tsx` (Suspense).
- Split by **route** first; that's where the big wins are.
