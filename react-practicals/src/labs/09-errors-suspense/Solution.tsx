import { lazy, Suspense, use, useState } from "react";
import { ErrorBoundary } from "../../lib/ErrorBoundary";
import { getUser, type User } from "../../lib/fakeApi";
import { NewsWidget, StocksWidget, WeatherWidget } from "./widgets";

// ✅ Code-split: separate chunk, fetched the first time it renders
const HeavyChart = lazy(() => import("./HeavyChart"));

// ✅ Cache promises OUTSIDE render — a new promise every render would suspend forever.
const userCache = new Map<number, Promise<User>>();
function fetchUser(id: number) {
  if (!userCache.has(id)) userCache.set(id, getUser(id));
  return userCache.get(id)!;
}

function UserCard({ id }: { id: number }) {
  const user = use(fetchUser(id)); // suspends until resolved, throws to the boundary if rejected
  return (
    <div className="card">
      <h4>{user.name}</h4>
      <p>{user.role}</p>
    </div>
  );
}

const widgetFallback = (error: Error, reset: () => void) => (
  <div className="card error-box">
    <h4>Widget unavailable</h4>
    <p className="hint">{error.message}</p>
    <button onClick={reset}>Retry</button>
  </div>
);

export default function Solution() {
  const [showChart, setShowChart] = useState(false);
  const [userId, setUserId] = useState(1);

  return (
    <>
      <div className="ok">
        ✅ Each widget has its own circuit breaker. The chart is its own JS chunk. <code>UserCard</code> reads data with{" "}
        <code>use()</code> and Suspense shows the fallback. Try user 99 → rejected promise → boundary.
      </div>

      <div className="grid">
        <ErrorBoundary fallback={widgetFallback}>
          <WeatherWidget />
        </ErrorBoundary>
        <ErrorBoundary fallback={widgetFallback}>
          <StocksWidget />
        </ErrorBoundary>
        <ErrorBoundary fallback={widgetFallback}>
          <NewsWidget />
        </ErrorBoundary>
      </div>

      <div className="panel">
        <button onClick={() => setShowChart(true)}>Show chart</button>
        {showChart && (
          <Suspense fallback={<p className="hint">Downloading chart chunk…</p>}>
            <HeavyChart />
          </Suspense>
        )}
      </div>

      <div className="panel">
        <div className="row">
          {[1, 2, 13, 99].map((id) => (
            <button key={id} onClick={() => setUserId(id)} className={id === userId ? "primary" : ""}>
              User {id}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 12, maxWidth: 260 }}>
          <ErrorBoundary key={userId} fallback={(e) => <p className="error-text">{e.message}</p>}>
            <Suspense fallback={<div className="card">⏳ Loading user…</div>}>
              <UserCard id={userId} />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>
    </>
  );
}
