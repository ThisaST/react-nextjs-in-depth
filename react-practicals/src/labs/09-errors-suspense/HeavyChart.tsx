// Pretend this pulls in a 300 KB charting library.
const data = Array.from({ length: 24 }, (_, i) => 20 + Math.round(Math.abs(Math.sin(i / 3)) * 70));

export default function HeavyChart() {
  return (
    <div className="card">
      <h4>📊 Heavy chart (lazy chunk)</h4>
      <svg width="100%" height="120" viewBox="0 0 240 100" preserveAspectRatio="none">
        {data.map((v, i) => (
          <rect key={i} x={i * 10 + 1} y={100 - v} width={8} height={v} rx={2} fill="#38bdf8" />
        ))}
      </svg>
    </div>
  );
}
