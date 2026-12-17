import { useState } from "react";
import { makeProducts } from "../../lib/fakeApi";

const allProducts = makeProducts(4000);

function slowFilter(filter: string) {
  const start = performance.now();
  while (performance.now() - start < 30) {} // pretend this is expensive (30ms)
  return allProducts.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));
}

type Props = {
  items: { id: number; name: string; price: number }[];
  onSelect: (id: number) => void;
  selectedId: number | null;
};

function ProductList({ items, onSelect, selectedId }: Props) {
  console.log("ProductList rendered", items.length);
  return (
    <ul className="clean" style={{ maxHeight: 280, overflow: "auto" }}>
      {items.map((p) => (
        <li key={p.id} onClick={() => onSelect(p.id)} style={{ cursor: "pointer", fontWeight: p.id === selectedId ? 700 : 400 }}>
          {p.name} — ${p.price}
        </li>
      ))}
    </ul>
  );
}

export default function Exercise() {
  const [filter, setFilter] = useState("");
  const [note, setNote] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const items = slowFilter(filter); // 🐛 recomputed on EVERY render, even when typing in `note`
  const onSelect = (id: number) => setSelectedId(id); // 🐛 new function every render

  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Type in “Unrelated input” — feel the lag. Check the console.</li>
          <li>Wrap <code>ProductList</code> in <code>memo</code>, <code>items</code> in <code>useMemo</code>, <code>onSelect</code> in <code>useCallback</code>.</li>
          <li>Typing in the filter is still slow → <code>useDeferredValue(filter)</code>.</li>
          <li>Open React DevTools → Profiler and record before/after.</li>
        </ol>
      </div>
      <div className="panel">
        <div className="row">
          <label>
            Filter products
            <input value={filter} onChange={(e) => setFilter(e.target.value)} />
          </label>
          <label>
            Unrelated input
            <input value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
        </div>
        <p className="hint">{items.length} products</p>
        <ProductList items={items} onSelect={onSelect} selectedId={selectedId} />
      </div>
    </>
  );
}
