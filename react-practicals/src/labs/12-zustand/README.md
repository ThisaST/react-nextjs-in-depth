# Lab 12 — Global client state with Zustand

> 📋 **Analogy:** Context is a **radio station**: everyone tuned in hears every broadcast.
> A Zustand store is a **noticeboard with named slots**. Each component watches only its slot
> ("cart count", "kitchen queue") and only looks up when *that* slot changes.

Do this after **Lab 07** (Context + useReducer) and **Lab 11** (Context patterns).

## Concepts

1. `create()` builds a store: state + the actions that change it, in one place, **outside React**.
2. `useCartStore(selector)` subscribes a component to one slice. It re-renders only when the selected value changes
   (compared with `Object.is`).
3. **Selectors should return a primitive or an existing reference.** Returning a new object or array every time
   (`s => ({ a: s.a, b: s.b })`) re-renders forever in Zustand v5. Wrap such selectors in `useShallow`.
4. **No provider.** Any component, any depth, can read or write the store.
5. `useCartStore.getState()` / `setState()` work in plain functions: analytics, websockets, tests.
6. Middleware: `persist` (localStorage), `devtools` (Redux DevTools), `immer` (mutable-looking updates).

## Exercise

1. Watch the ⟳ counters: every menu card re-renders when the kitchen queue ticks.
2. Build `useCartStore` (items, `add`, `remove`, `clear`) and a separate `useKitchenStore`.
3. Subscribe with selectors, delete `StoreProvider`.
4. Add `persist` and a `checkoutSummary()` that uses `getState()`.
5. `npm test` → make `store.test.ts` pass. Compare your store with `store.ts`.

## Production notes: which tool for which state?

| Kind of state | Tool |
| --- | --- |
| One component's UI state | `useState` / `useReducer` |
| Rarely changing, app-wide (theme, auth user, locale) | Context |
| Fast-changing client state read by many components | **Zustand** (or Redux Toolkit, Jotai) |
| Server data (API responses, caching, refetching) | **TanStack Query**, not Zustand |
| Shareable state (filters, tab, page) | The URL |

- Keep stores small and per feature (`features/cart/store.ts`), not one giant store.
- Next.js: a module-level store is shared by every request on the server. In App Router apps, create the store per
  request inside a provider (`createStore` + context), or keep stores in Client Components only.
