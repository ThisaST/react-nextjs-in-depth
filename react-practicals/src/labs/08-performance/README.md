# Lab 08 — Performance

> 🧾 **Analogy:** Memoization is a **cache with a receipt**. React keeps the old result and only reuses it if the
> receipt (dependencies / props) matches exactly. A new object `{}` every render = a new receipt = cache miss.

## Concepts

1. **When does a component re-render?** When its state changes, its parent re-renders, or a context it reads changes.
   *Props changing* is not the trigger — the parent re-rendering is.
2. **Re-rendering is usually cheap.** Measure first (React DevTools → Profiler, "Highlight updates").
3. **`React.memo(Component)`** skips re-rendering if props are shallow-equal.
4. **`useMemo`** caches an expensive *value*; **`useCallback`** caches a *function* so `memo` children see the same prop.
5. **Referential equality trap:** `memo` is useless if you pass `onClick={() => …}` or `style={{…}}` — new every render.
6. **Concurrent features:** `useDeferredValue` / `useTransition` keep typing responsive while a heavy render lags behind.
7. **React Compiler** (stable) auto-memoizes at build time — in new projects you'll write far fewer `useMemo`/`useCallback`.
8. **The cheapest fix is often structural:** move state down, or pass components as `children`.

## Exercise

1. Type in the "Unrelated input". It lags, because typing re-renders the 4,000-row list.
2. Open the console: `ProductList rendered` logs on every keystroke.
3. Fix with `memo(ProductList)` + `useMemo` for the filtered list + `useCallback` for `onSelect`.
4. Type in the filter box — still slow. Use `useDeferredValue(filter)` so the input stays snappy.
5. Bonus: fix it structurally instead — move the unrelated input into its own component.

## Production notes

- Long lists (1k+ rows): **virtualize** (TanStack Virtual / react-window) — render only what's visible.
- Bundle size is performance: code-split routes (Lab 09), check with `vite build` + rollup visualizer.
- Images: correct sizes, lazy loading, modern formats. Core Web Vitals: LCP, INP, CLS.
