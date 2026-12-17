// LAB 01 — EXERCISE
// Everything below is copy-pasted markup. Refactor it into components.

const products = [
  { id: 1, name: "Mechanical Keyboard", price: 120 },
  { id: 2, name: "USB-C Cable", price: 12 },
  { id: 3, name: "Desk Lamp", price: 45 },
  { id: 4, name: "4K Monitor", price: 340 },
];

// TODO 1: create `function ProductCard({ name, price }: { name: string; price: number })`
// TODO 3: create `function Card({ title, children }: { title: string; children: React.ReactNode })`

export default function Exercise() {
  // Peek behind the curtain: JSX is just an object.
  const element = <h4 className="x">Hello</h4>;
  console.log("A React element is a plain object:", element);

  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Extract a <code>ProductCard</code> component.</li>
          <li>Render every item in <code>products</code> with <code>.map()</code> (don't forget <code>key</code>).</li>
          <li>Create a <code>Card</code> wrapper that uses <code>children</code>, wrap the grid in it.</li>
          <li>Bonus: show “🔥 On sale” when price &lt; 50.</li>
        </ol>
        <p className="hint">Open the console to see what a JSX element really is.</p>
      </div>

      {/* TODO 2: replace this copy-paste with products.map(...) */}
      <div className="grid">
        <div className="card">
          <h4>Mechanical Keyboard</h4>
          <p>$120</p>
        </div>
        <div className="card">
          <h4>USB-C Cable</h4>
          <p>$12</p>
        </div>
        <div className="card">
          <h4>Desk Lamp</h4>
          <p>$45</p>
        </div>
      </div>
    </>
  );
}
