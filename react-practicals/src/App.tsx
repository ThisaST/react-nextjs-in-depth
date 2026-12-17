import { Suspense, useSyncExternalStore } from "react";
import { labs } from "./labs";
import { ErrorBoundary } from "./lib/ErrorBoundary";

// A tiny hash router built on useSyncExternalStore — the official way to subscribe
// React to something that lives OUTSIDE React (the URL, localStorage, a store…).
function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
const getHash = () => window.location.hash;

export default function App() {
  const hash = useSyncExternalStore(subscribe, getHash);
  const [, labId = labs[0].id, mode = "exercise"] = hash.split("/");
  const lab = labs.find((l) => l.id === labId) ?? labs[0];
  const View = mode === "solution" ? lab.Solution : lab.Exercise;

  return (
    <div className="shell">
      <aside className="sidebar">
        <h2>⚛️ React Practicals</h2>
        <ol>
          {labs.map((l) => (
            <li key={l.id}>
              <a href={`#/${l.id}/exercise`} className={l.id === lab.id ? "active" : ""}>
                <span className="num">{l.id}</span> {l.title}
              </a>
            </li>
          ))}
        </ol>
      </aside>

      <main className="stage">
        <header className="lab-header">
          <div>
            <h1>
              Lab {lab.id} · {lab.title}
            </h1>
            <p className="analogy">💡 {lab.analogy}</p>
            <p className="path">
              📁 <code>src/labs/{lab.folder}/</code> — read the <code>README.md</code> there first
            </p>
          </div>
          <div className="toggle">
            <a href={`#/${lab.id}/exercise`} className={mode !== "solution" ? "on" : ""}>
              Exercise
            </a>
            <a href={`#/${lab.id}/solution`} className={mode === "solution" ? "on" : ""}>
              Solution
            </a>
          </div>
        </header>

        {/* key = reset the boundary when you switch labs (Lab 03: keys reset state!) */}
        <ErrorBoundary key={hash}>
          {/* Each lab is lazy-loaded → its own JS chunk. Check the Network tab. (Lab 09) */}
          <Suspense fallback={<p className="hint">Loading lab chunk…</p>}>
            <section className="lab-body">
              <View />
            </section>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}
