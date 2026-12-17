import { useEffect, useState } from "react";
import { searchUsers, type User } from "../../lib/fakeApi";

// 🍝 Everything inline. Extract three custom hooks (see README).
export default function Exercise() {
  // --- persisted setting (→ useLocalStorage) ---
  const [compact, setCompact] = useState<boolean>(() => {
    const raw = localStorage.getItem("lab06-compact");
    return raw ? JSON.parse(raw) : false;
  });
  useEffect(() => {
    localStorage.setItem("lab06-compact", JSON.stringify(compact));
  }, [compact]);

  // --- debounce (→ useDebouncedValue) ---
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState(query);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 400);
    return () => clearTimeout(t);
  }, [query]);

  // --- data fetching (→ useUserSearch) ---
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!debounced) return setUsers([]);
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);
    searchUsers(debounced, controller.signal)
      .then(setUsers)
      .catch((e) => e.name !== "AbortError" && setError(String(e)))
      .finally(() => !controller.signal.aborted && setIsLoading(false));
    return () => controller.abort();
  }, [debounced]);

  return (
    <>
      <div className="task">
        <strong>Your task</strong>: extract <code>useLocalStorage</code>, <code>useDebouncedValue</code> and{" "}
        <code>useUserSearch</code> into <code>hooks.ts</code>. Behaviour must stay identical.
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
