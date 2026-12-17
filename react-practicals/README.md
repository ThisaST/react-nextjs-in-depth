# React Practicals

Twelve hands-on labs. Each lab has a **README** (concept + analogy + tasks), an **Exercise** (buggy / incomplete) and
a **Solution**. Switch between them with the toggle in the top-right of the app.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest + Testing Library (Labs 07, 10, 12)
npm run build      # see code splitting: one chunk per lab
```

| # | Lab | Folder | You'll fix… |
|---|-----|--------|-------------|
| 01 | JSX & Components | `src/labs/01-components` | Copy-paste markup → reusable components, `children` |
| 02 | State & Snapshots | `src/labs/02-state` | `+3` adds 1, mutation doesn't re-render |
| 03 | Reconciliation & Keys | `src/labs/03-keys` | Index keys swap state between rows |
| 04 | Effects & Race Conditions | `src/labs/04-effects` | Stale search results, leaking intervals |
| 05 | Forms, Refs & Actions | `src/labs/05-forms` | Validation, focus, double-submit (`useActionState`) |
| 06 | Custom Hooks | `src/labs/06-custom-hooks` | Extract `useDebouncedValue`, `useLocalStorage`, `useUserSearch` |
| 07 | Context & useReducer | `src/labs/07-context-reducer` | Prop drilling → Context + reducer |
| 08 | Performance | `src/labs/08-performance` | Laggy typing → `memo`, `useMemo`, `useCallback`, `useDeferredValue` |
| 09 | Error Boundaries & Suspense | `src/labs/09-errors-suspense` | White screen → per-widget boundaries, lazy chunks, `use()` |
| 10 | Testing like a User | `src/labs/10-testing` | Write the missing Testing Library tests |
| 11 | Context Patterns | `src/labs/11-context-patterns` | One giant context re-renders everything → split, stabilise, colocate |
| 12 | Global State with Zustand | `src/labs/12-zustand` | Context-as-a-store → Zustand store, selectors, `persist`, `getState()` |

Install **React DevTools** in your browser before you start — Lab 08 uses the Profiler.
