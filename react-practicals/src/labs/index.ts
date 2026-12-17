import { lazy, type ComponentType, type LazyExoticComponent } from "react";

type Lab = {
  id: string;
  folder: string;
  title: string;
  analogy: string;
  Exercise: LazyExoticComponent<ComponentType>;
  Solution: LazyExoticComponent<ComponentType>;
};

// Every import() below becomes a separate chunk in the production build.
export const labs: Lab[] = [
  {
    id: "01",
    folder: "01-components",
    title: "JSX & Components",
    analogy: "Components are LEGO bricks: small, reusable, snapped together with props.",
    Exercise: lazy(() => import("./01-components/Exercise")),
    Solution: lazy(() => import("./01-components/Solution")),
  },
  {
    id: "02",
    folder: "02-state",
    title: "State & Snapshots",
    analogy: "Each render is a photograph. State is frozen inside that photo.",
    Exercise: lazy(() => import("./02-state/Exercise")),
    Solution: lazy(() => import("./02-state/Solution")),
  },
  {
    id: "03",
    folder: "03-keys",
    title: "Rendering, Reconciliation & Keys",
    analogy: "Keys are name tags at a party. Without them React greets the wrong guest.",
    Exercise: lazy(() => import("./03-keys/Exercise")),
    Solution: lazy(() => import("./03-keys/Solution")),
  },
  {
    id: "04",
    folder: "04-effects",
    title: "Effects & Race Conditions",
    analogy: "useEffect is a subscription: whatever you sign up for, you must cancel.",
    Exercise: lazy(() => import("./04-effects/Exercise")),
    Solution: lazy(() => import("./04-effects/Solution")),
  },
  {
    id: "05",
    folder: "05-forms",
    title: "Forms, Refs & Actions",
    analogy: "A ref is a sticky note React doesn't read — writing on it never causes a re-render.",
    Exercise: lazy(() => import("./05-forms/Exercise")),
    Solution: lazy(() => import("./05-forms/Solution")),
  },
  {
    id: "06",
    folder: "06-custom-hooks",
    title: "Custom Hooks",
    analogy: "Custom hooks are recipes: write the steps once, cook in any kitchen.",
    Exercise: lazy(() => import("./06-custom-hooks/Exercise")),
    Solution: lazy(() => import("./06-custom-hooks/Solution")),
  },
  {
    id: "07",
    folder: "07-context-reducer",
    title: "Context & useReducer",
    analogy: "Prop drilling is passing a note down 10 desks. Context is the office intercom.",
    Exercise: lazy(() => import("./07-context-reducer/Exercise")),
    Solution: lazy(() => import("./07-context-reducer/Solution")),
  },
  {
    id: "08",
    folder: "08-performance",
    title: "Performance",
    analogy: "Memoization is a cache with a receipt: only reuse it if the ingredients match.",
    Exercise: lazy(() => import("./08-performance/Exercise")),
    Solution: lazy(() => import("./08-performance/Solution")),
  },
  {
    id: "09",
    folder: "09-errors-suspense",
    title: "Error Boundaries & Suspense",
    analogy: "Error boundaries are circuit breakers: one room blacks out, not the whole house.",
    Exercise: lazy(() => import("./09-errors-suspense/Exercise")),
    Solution: lazy(() => import("./09-errors-suspense/Solution")),
  },
  {
    id: "10",
    folder: "10-testing",
    title: "Testing like a User",
    analogy: "Test what the customer sees, not how the kitchen works.",
    Exercise: lazy(() => import("./10-testing/Exercise")),
    Solution: lazy(() => import("./10-testing/Solution")),
  },
  {
    id: "11",
    folder: "11-context-patterns",
    title: "Context Patterns",
    analogy: "A context is a radio station: put a ticking clock on it and every listener wakes up each second.",
    Exercise: lazy(() => import("./11-context-patterns/Exercise")),
    Solution: lazy(() => import("./11-context-patterns/Solution")),
  },
  {
    id: "12",
    folder: "12-zustand",
    title: "Global State with Zustand",
    analogy: "A Zustand store is a noticeboard with named slots: each component watches only its own slot.",
    Exercise: lazy(() => import("./12-zustand/Exercise")),
    Solution: lazy(() => import("./12-zustand/Solution")),
  },
];
