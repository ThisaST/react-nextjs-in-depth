# React & Next.js — In Depth, with Practicals

A 60-minute session for junior engineers: from **how the web used to work** → **single-page apps** → **React in depth**
→ **production-grade React** → **Next.js**. Every concept has a runnable practical in this repo.

## Setup (do this before the session)

Requirements: **Node 20+**, a code editor, Chrome/Edge/Firefox with **React DevTools**.

```bash
git clone https://github.com/ThisaST/react-nextjs-in-depth.git
cd react-nextjs-in-depth

# 00 — no install needed
node 00-web-evolution/server.js            # http://localhost:4000

# React labs
cd react-practicals && npm install && npm run dev      # http://localhost:5173

# Next.js labs
cd nextjs-practicals && npm install && npm run dev     # http://localhost:3000
```

## Repo map

```
00-web-evolution/     MPA vs SPA side by side (zero dependencies)
react-practicals/     12 labs — each: README (concept + analogy) · Exercise (broken) · Solution
nextjs-practicals/    6 practicals — Server Components, rendering, routing, streaming, Server Actions, APIs
```

## Session agenda (60 min)

| Time | Section | Practical |
|------|---------|-----------|
| 0–8 | How the web worked: MPA → AJAX → SPA | `00-web-evolution` |
| 8–14 | Why React · UI = f(state) · JSX · components | Lab 01 |
| 14–22 | State as snapshots · render → commit · reconciliation & keys | Lab 02, 03 |
| 22–30 | Effects & cleanup · refs · forms & Actions | Lab 04, 05 |
| 30–36 | Custom hooks · Context + useReducer · where state lives | Lab 06, 07 (then 11, 12) |
| 36–42 | Performance · error boundaries · Suspense · testing | Lab 08, 09, 10 |
| 42–47 | Production-level React: structure, tooling, checklist | — |
| 47–57 | Next.js: RSC, rendering strategies, routing, streaming, Server Actions | N1–N6 |
| 57–60 | Q&A + homework | — |

## Homework

1. Finish every lab's Exercise without peeking at the Solution, then diff yours against it.
2. Make all `it.todo` tests in `react-practicals/src/labs/10-testing/LoginForm.test.tsx` pass.
3. Next.js: add a "Delete" Server Action to N5 and a `POST` handler to N6 with input validation.
4. Labs 11 and 12: split an oversized Context, then move the café cart to a **Zustand** store with selectors and `persist`.
5. Stretch: rebuild Lab 04's search with **TanStack Query** and compare.

## Further reading

- react.dev — *Learn* section, especially "Thinking in React", "You Might Not Need an Effect", "Preserving and Resetting State"
- nextjs.org/docs — App Router
- testing-library.com — Guiding principles
