# Lab 07 — Context & useReducer

> 📢 **Analogy:** Prop drilling is **passing a note down 10 desks** — every desk has to touch it, even if they don't care.
> Context is the **office intercom**: anyone who's listening hears it directly.
> `useReducer` is a **bank teller**: you don't edit the ledger yourself, you hand over a slip (`{ type: "deposit" }`)
> and the teller applies the rules.

## Concepts

1. **Lifting state up:** shared state lives in the closest common parent.
2. **Prop drilling** becomes painful when many layers just forward props.
3. **Context** = dependency injection for the component tree. `createContext` → `<Provider value>` → `use(Ctx)` / `useContext(Ctx)`.
4. **Every consumer re-renders when the context value changes.** Keep values stable (`useMemo`) and split
   contexts by update frequency (e.g. `CartStateContext` vs `CartDispatchContext`).
5. **useReducer** centralises update logic in a pure function `(state, action) => newState` — easy to test, easy to log.

## Exercise

1. Follow the `cart` prop from `Exercise` → `Layout` → `Header` → `CartBadge`. `Layout` and `Header` don't use it.
2. Create a `CartContext` + `CartProvider` (with `useReducer`) and remove the drilling.
3. Actions: `add`, `remove`, `clear`. Write the reducer as a pure function.
4. Bonus: wrap the provider value in `useMemo`, and expose a `useCart()` hook that throws if used outside the provider.

## Production notes — where should state live?

| Kind of state | Tool |
| --- | --- |
| Local UI (open/closed, input) | `useState` |
| Complex local transitions | `useReducer` |
| App-wide, rarely changing (theme, auth user, locale) | Context |
| Server data (API responses) | **TanStack Query** / framework loaders — *not* Redux/Context |
| Frequently changing global client state | **Zustand** / Redux Toolkit / Jotai |
| Shareable/bookmarkable (filters, tabs, page) | **The URL** (search params) |
