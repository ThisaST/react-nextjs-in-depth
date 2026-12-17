# Lab 10 — Testing like a User

> 🍽️ **Analogy:** Test what the **customer** experiences ("I ordered pasta, I got pasta"), not how the **kitchen** works
> ("the chef used the blue pan"). Then you can renovate the kitchen without rewriting every test.

## Concepts

1. **Testing Library philosophy:** query the DOM the way users and screen readers do —
   `getByRole`, `getByLabelText`, `getByText`. Avoid test-ids and never test internal state.
2. **`userEvent`** simulates real interactions (focus, keystrokes, clicks) — prefer it over `fireEvent`.
3. **`findBy*`** waits for async UI; **`queryBy*`** returns null (for asserting absence).
4. **Pyramid for front-end:** many unit tests (pure functions, reducers, hooks) → a solid layer of component tests →
   a few end-to-end tests (Playwright) for critical flows (login, checkout).

## Run

```bash
npm test            # watch mode
npm run test:run    # once (CI)
```

## Exercise

Open `LoginForm.test.tsx`. Two tests pass already. Implement the `it.todo` ones:

1. Shows an error when the password is shorter than 8 chars.
2. Calls `onLogin` with email + password when valid.
3. Disables the button while submitting.

The reference answers are in `LoginForm.solution.test.tsx`.

## Production notes

- Mock the network at the boundary with **MSW**, not by mocking `fetch` in every test.
- Run tests + typecheck + lint in CI on every PR. Add Playwright smoke tests for the money paths.
- Accessible markup makes tests easier *and* the app better: if `getByRole` can't find it, neither can a screen reader.
