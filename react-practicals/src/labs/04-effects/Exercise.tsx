import { useEffect, useState } from "react";
import { searchUsers, type User } from "../../lib/fakeApi";

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => {
      console.log("tick from interval", id);
      setNow(new Date());
    }, 1000);
    // 🐛 BUG: no cleanup → intervals keep running after unmount
  }, []);
  return <p>🕐 {now.toLocaleTimeString()}</p>;
}

export default function Exercise() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [resultCount, setResultCount] = useState(0);
  const [showClock, setShowClock] = useState(true);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    setLoading(true);
    // 🐛 BUG: race condition — older, slower responses can overwrite newer ones
    searchUsers(query).then((users) => {
      setResults(users);
      setLoading(false);
    });
  }, [query]);

  // 🐛 SMELL: derived state synced through an effect → extra render, can be out of sync for a frame
  useEffect(() => {
    setResultCount(results.length);
  }, [results]);

  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Type <code>ada</code> fast. Final results show matches for “a”. Fix the race with <code>AbortController</code> + cleanup.</li>
          <li>Toggle the clock a few times and watch the console. Return a cleanup that calls <code>clearInterval</code>.</li>
          <li>Delete the <code>resultCount</code> state + effect. Compute <code>results.length</code> during render.</li>
          <li>Bonus: add an <code>error</code> state and show it.</li>
        </ol>
      </div>

      <div className="panel">
        <h3>User search</h3>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users…" />
        <p className="hint">
          {loading ? "Loading…" : `${resultCount} result(s) for “${query}”`}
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
        <h3>Leaky clock</h3>
        <button onClick={() => setShowClock((s) => !s)}>{showClock ? "Unmount" : "Mount"} clock</button>
        {showClock && <Clock />}
      </div>
    </>
  );
}
