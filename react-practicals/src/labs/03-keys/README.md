# Lab 03 — Rendering, Reconciliation & Keys

> 🏷️ **Analogy:** Keys are **name tags at a party**. When people shuffle around, React uses the tag to know who is who.
> Use the array index as a key and it's like tagging people by "whoever stands 1st, 2nd, 3rd" — shuffle them and
> React greets the wrong guest (and hands them someone else's drink = state).

## Concepts

1. **Virtual DOM / element tree.** Each render produces a new tree of plain objects.
2. **Reconciliation** = diffing the new tree against the previous one, then committing only the changes to the real DOM.
3. **Diffing heuristics** (why it's O(n), not O(n³)):
   - Different element **type** at the same position → throw the subtree away, mount fresh (state lost).
   - Same type → keep the DOM node + component state, update props.
   - In lists, **`key`** decides identity, not position.
4. **State belongs to a position in the tree**, not to the component function.
5. **`key` as a reset button:** `<Profile key={userId} />` → new key = brand-new component with fresh state.

## Exercise

1. Type something different into each row's input.
2. Click **Add to top**. The text in the inputs is now next to the *wrong* names. Why?
3. Fix it with a stable key (`todo.id`). Never `Math.random()` — that remounts on every render.
4. In the "Reset with key" panel, switch users: the draft message survives (bug!). Fix it by adding `key={userId}`.

## Production notes

- Keys must be **stable, unique among siblings, and come from your data** (DB id, slug, uuid generated on create).
- Index as key is only OK for static lists that never reorder/filter/insert.
- Don't define components inside other components — a new function each render = new *type* = remount every render.
