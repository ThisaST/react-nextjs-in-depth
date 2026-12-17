# Lab 02 — State & Snapshots

> 📸 **Analogy:** Every render is a **photograph**. Inside a photo, `count` is frozen.
> `setCount` doesn't change the photo — it asks React to **take a new photo** with a new value.

## Concepts

1. **State is a snapshot.** Inside one render, `count` is a constant. `setCount(count + 1)` three times
   = "set it to 0+1" three times = **1**, not 3.
2. **Updates are batched.** React waits until your event handler finishes, then re-renders once.
3. **Updater functions** queue changes: `setCount(c => c + 1)` reads the *latest* pending value.
4. **Never mutate state.** React compares by reference (`Object.is`). `items.push(x); setItems(items)` → same
   array reference → React thinks nothing changed → **no re-render**.
5. **The render cycle:** Trigger (setState) → Render (call your function, build new element tree) →
   Commit (apply the minimal DOM diff) → Browser paints.

## Exercise

1. Click **+3**. It only adds 1. Fix it with updater functions.
2. Click **Add item**. Nothing shows. Fix the mutation bug (create a new array).
3. Click **Toggle done** — it also mutates. Fix with `.map()` + object spread.
4. Watch the render counter badge: how many renders does one +3 click cause? (Batching!)

## Production notes

- Keep state **minimal**. If you can compute it from props/other state, *don't store it* (derived state).
- Group state that changes together (`useState({x, y})`), split state that changes independently.
- For deeply nested updates, consider `useReducer` (Lab 07) or Immer.
