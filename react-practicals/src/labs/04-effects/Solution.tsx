import { useEffect, useState } from "react";
import { searchUsers, type User } from "../../lib/fakeApi";

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id); // ✅ cancel the subscription
  }, []);
  return <p>🕐 {now.toLocaleTimeString()}</p>;
}

export default function Solution() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<User[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const [showClock, setShowClock] = useState(true);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setStatus("idle");
      return;
    }
    const controller = new AbortController();
    setStatus("loading");

    searchUsers(query, controller.signal)
      .then((users) => {
        setResults(users);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // stale request, we cancelled it on purpose
        setError(String(err));
        setStatus("error");
      });

    // ✅ Runs before the next effect (new query) and on unmount → old request is cancelled
    return () => controller.abort();
  }, [query]);

  // ✅ Derived during render — no effect, no extra state
  const resultCount = results.length;

  return (
    <>
      <div className="ok">
        ✅ Each keystroke aborts the previous request, so only the latest query can ever set state. In production,
        prefer TanStack Query: <code>useQuery({"{ queryKey: ['users', query], queryFn }"})</code> does this + caching.
      </div>

      <div className="panel">
        <h3>User search</h3>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users…" />
        <p className="hint">
          {status === "loading" && "Loading…"}
          {status === "error" && <span className="error-text">{error}</span>}
          {status === "success" && `${resultCount} result(s) for “${query}”`}
          {status === "success" && resultCount === 0 && " — try “an”"}
        </p>
        <ul className="clean">
          {results.map((u) => (
            <li key={u.id}>
              {u.name} <span className="badge">{u.role}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h3>Clean clock</h3>
        <button onClick={() => setShowClock((s) => !s)}>{showClock ? "Unmount" : "Mount"} clock</button>
        {showClock && <Clock />}
      </div>
    </>
  );
}
