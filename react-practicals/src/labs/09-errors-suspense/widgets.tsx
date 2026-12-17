import { useState } from "react";

export function WeatherWidget() {
  return (
    <div className="card">
      <h4>🌤️ Weather</h4>
      <p>Colombo, 31°C</p>
    </div>
  );
}

export function NewsWidget() {
  return (
    <div className="card">
      <h4>📰 News</h4>
      <p>React 19 adoption keeps climbing.</p>
    </div>
  );
}

export function StocksWidget() {
  const [broken, setBroken] = useState(false);
  if (broken) {
    // Simulates bad API data, e.g. reading .price of undefined
    throw new Error("StocksWidget: cannot read properties of undefined (reading 'price')");
  }
  return (
    <div className="card">
      <h4>📈 Stocks</h4>
      <p>AAPL 231.4</p>
      <button onClick={() => setBroken(true)}>Break stocks widget</button>
    </div>
  );
}
