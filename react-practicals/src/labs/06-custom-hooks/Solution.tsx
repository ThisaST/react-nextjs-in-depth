import { useState } from "react";
import { useDebouncedValue, useLocalStorage, useUserSearch } from "./hooks";

export default function Solution() {
  const [compact, setCompact] = useLocalStorage("lab06-compact", false);
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query, 400);
  const { users, isLoading, error } = useUserSearch(debounced);

  return (
    <>
      <div className="ok">
        ✅ The component now reads like a sentence. Logic lives in <code>hooks.ts</code>, reusable and testable on its
        own. Open a second tab: both share localStorage, but each component instance has its own React state.
      </div>
      <div className="panel">
        <div className="row">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search (debounced 400ms)…" />
          <label className="row">
            <input type="checkbox" checked={compact} onChange={(e) => setCompact(e.target.checked)} /> compact (persisted)
          </label>
        </div>
        <p className="hint">{isLoading ? "Loading…" : error ?? `Searching for: “${debounced}”`}</p>
        <ul className="clean" style={{ gap: compact ? 0 : 10 }}>
          {users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
