# Lab 05 — Forms, Refs & Actions

> 📝 **Analogy:** State is the **whiteboard** in the meeting room — change it and everyone looks up (re-render).
> A ref is a **sticky note in your pocket** — you can write on it any time, nobody notices (no re-render).

## Concepts

1. **Controlled input:** React state is the source of truth (`value` + `onChange`). Great for live validation/formatting.
2. **Uncontrolled input:** the DOM holds the value; read it on submit via `FormData` or a ref. Less re-rendering, simpler.
3. **`useRef`** = a mutable box that survives renders: DOM nodes (focus, scroll, measure), timer ids, previous values.
4. **React 19 Actions:** `<form action={fn}>` + `useActionState` give you pending state, the result, and progressive
   enhancement. `useFormStatus` reads the parent form's pending state from inside a button.

## Exercise

1. The form submits with empty fields. Add validation: name required, email must contain `@`, show errors.
2. Use a ref to **focus the first invalid field** on submit.
3. The submit button can be double-clicked → duplicate signups. Disable it while pending.
4. Bonus: rewrite it with `useActionState` (see the solution).

## Production notes

- Real apps: **React Hook Form** (uncontrolled, fast) + **Zod** (schema validation shared with the backend).
- Validate on the server too. Client validation is UX, server validation is security.
- Accessibility: every input needs a `<label>`, errors linked via `aria-describedby`, `aria-invalid`.
