# Lab 06 — Custom Hooks

> 🍳 **Analogy:** A custom hook is a **recipe**. Write the steps once (`useDebounce`), cook it in any kitchen (component).
> Each kitchen gets its **own ingredients** — hooks share *logic*, never *state*.

## Concepts

1. A custom hook is just a function whose name starts with `use` and which calls other hooks.
2. **Rules of Hooks:** call them at the top level, in the same order, every render. No hooks in `if`/loops/callbacks.
   (React identifies hook state by call order — like numbered lockers.)
3. Two components calling `useLocalStorage("theme")` get **separate** state. To share state, lift it up or use context/store.
4. Good hooks hide *how*, expose *what*: `const { data, error, isLoading } = useUsers(query)`.

## Exercise

The component in `Exercise.tsx` does three things inline: debounces the search, persists a setting to
localStorage, and fetches users. Extract:

1. `useDebouncedValue(value, delayMs)`
2. `useLocalStorage(key, initialValue)` — returns `[value, setValue]` like `useState`
3. `useUserSearch(query)` — returns `{ users, isLoading, error }`

Then use them in the component. It should shrink to ~15 lines.

## Production notes

- Put shared hooks in `src/hooks/`, feature-specific ones next to the feature.
- Use `eslint-plugin-react-hooks` — it catches missing deps and rules-of-hooks violations. Non-negotiable.
- Before writing `useFetch`, reach for TanStack Query. Before `useLocalStorage`, check if `useSyncExternalStore` fits.
