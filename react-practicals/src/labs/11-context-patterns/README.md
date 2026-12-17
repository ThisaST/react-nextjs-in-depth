# Lab 11 — Context patterns: split, stabilise, colocate

> 📻 **Analogy:** a context is a **radio station**. Every component tuned in hears every broadcast.
> Put the weather, the news and a ticking clock on ONE station and everyone wakes up every second.
> Give each topic its own station, and only broadcast when something actually changed.

Do this after **Lab 07**, which showed *why* Context beats prop drilling. This lab is about using it without
re-rendering the whole app.

## Concepts

1. **Every consumer re-renders when the context value changes identity.** `value={{ … }}` written inline is a new
   object on every render of the provider, so every consumer re-renders, even if nothing it reads changed.
2. **Split contexts by concern and by update frequency.** Theme (rare), user (almost never), live data (often)
   belong in different contexts.
3. **Stabilise values** with `useMemo` / `useCallback`, or with module constants for values that never change.
4. **Colocate state.** If only one component needs it (a clock), it is not shared state: keep it in that component.
5. **Split state from actions** when many components only *write*: a `CartDispatchContext` never changes, so
   buttons that only dispatch never re-render.
6. **Context is not a state manager.** It is a delivery mechanism. When many components read *different slices* of
   fast-changing global state, use a store with selectors: that is **Lab 12 (Zustand)**.

## Exercise

Open the lab and watch the ⟳ render counters (they count double in dev because of StrictMode).

1. Only `Clock` should change every second. Which other components re-render with it?
2. Split `AppContext` into `ThemeContext` and `UserContext`.
3. Stabilise each value (`useMemo`, `useCallback`, a module constant).
4. Move the clock state into `Clock` itself.
5. Done when only Clock ticks, and toggling the theme re-renders only the two theme readers.

## Production notes

- Always ship a `useX()` hook that throws outside its provider. It turns a silent `undefined` into a clear error.
- React DevTools → Profiler → "Why did this render?" names the context that changed.
- The React Compiler memoises components and values for you, but it cannot split one oversized context for you.
