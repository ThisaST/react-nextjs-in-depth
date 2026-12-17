# Lab 01 — JSX & Components

> 🧱 **Analogy:** Components are LEGO bricks. Props are the shape of the studs — they decide how bricks snap together.
> `children` is the hollow inside a brick: you can put *any* other brick in it.

## Concepts

1. **JSX is not HTML.** It compiles to function calls:
   ```jsx
   <Button kind="primary">Buy</Button>
   // ⬇ compiles to
   jsx(Button, { kind: "primary", children: "Buy" })
   ```
   That returns a plain **object** (a "React element") — a *description* of UI, not real DOM.
2. **A component is a function** `(props) => elements`. It must be **pure**: same props → same output, no side effects while rendering.
3. **Props flow down, read-only.** A child never edits its props. (One-way data flow.)
4. **Composition over configuration.** Prefer `children` / slots over 15 boolean props.

## Exercise (open `Exercise.tsx`)

1. Turn the hard-coded product markup into a reusable `<ProductCard name price tag? />`.
2. Render all items from the `products` array with `.map()`.
3. Build a `<Card title>` wrapper that accepts `children`, and wrap the product grid in it.
4. Bonus: show a "🔥 On sale" tag only when `price < 50` (conditional rendering with `&&` or ternary).

## Production notes

- Type your props (TypeScript). It is the cheapest documentation you'll ever write.
- One component per file once it's reused; colocate styles/tests next to it.
- Watch out: `{count && <Badge />}` renders `0` when count is 0. Use `{count > 0 && …}`.
