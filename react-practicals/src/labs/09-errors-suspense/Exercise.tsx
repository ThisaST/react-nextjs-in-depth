import { useState } from "react";
import HeavyChart from "./HeavyChart"; // 🐛 eager import → always in the main bundle
import { NewsWidget, StocksWidget, WeatherWidget } from "./widgets";

export default function Exercise() {
  const [showChart, setShowChart] = useState(false);

  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Click <em>Break stocks widget</em>: everything disappears. Give each widget its own <code>ErrorBoundary</code>.</li>
          <li>Make <code>HeavyChart</code> a <code>lazy()</code> import and wrap it in <code>&lt;Suspense&gt;</code>.</li>
          <li>Verify in DevTools → Network that the chart chunk loads on demand.</li>
        </ol>
      </div>

      {/* 🐛 No boundaries: one widget crash takes down the whole dashboard */}
      <div className="grid">
        <WeatherWidget />
        <StocksWidget />
        <NewsWidget />
      </div>

      <div className="panel">
        <button onClick={() => setShowChart(true)}>Show chart</button>
        {showChart && <HeavyChart />}
      </div>
    </>
  );
}
