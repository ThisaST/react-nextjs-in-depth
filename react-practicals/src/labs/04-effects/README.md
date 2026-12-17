# Lab 04 — Effects & Race Conditions

> 📡 **Analogy:** `useEffect` is a **subscription**. Whatever you sign up for (a timer, a socket, a fetch),
> you must cancel when you leave — otherwise you keep getting mail at an address you moved out of.

## Concepts

1. **Effects run after commit** — after React has painted. They are for **synchronising with things outside React**
   (network, timers, DOM APIs, subscriptions, analytics).
2. **Dependency array** = "re-sync when these change". Lie about it and you get stale data.
3. **Cleanup** runs before the next effect and on unmount. StrictMode (dev) runs mount→cleanup→mount to prove you have one.
4. **Race condition:** type "a" then "ad". The "a" request is slower and lands *last*, overwriting the correct results.
   Fix: ignore stale responses (`let ignore = true` in cleanup) or cancel them (`AbortController`).
5. **You might not need an effect.**
   - Derived data → compute during render.
   - Responding to a user event → do it in the event handler.

## Exercise

1. Type `ada` quickly in the search box. Watch results flicker and end up wrong (results for "a").
2. Add cleanup with an `AbortController` (the fake API supports `signal`).
3. The clock leaks: open/close it repeatedly, check the console — intervals pile up. Add `clearInterval` cleanup.
4. Remove the `useEffect` that computes `resultCount` into state — just compute it during render.

## Production notes

- In real apps, **don't hand-roll data fetching in effects**. Use **TanStack Query** / SWR (caching, dedupe, retries,
  background refetch) or your framework's data layer (Next.js Server Components, React Router loaders).
- Always handle the 3 states: loading, error, success (+ empty).
