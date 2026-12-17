import { memo, useCallback, useDeferredValue, useMemo, useState } from "react";
import { makeProducts } from "../../lib/fakeApi";

const allProducts = makeProducts(4000);

function slowFilter(filter: string) {
  const start = performance.now();
  while (performance.now() - start < 30) {}
  return allProducts.filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()));
}

type Props = {
  items: { id: number; name: string; price: number }[];
  onSelect: (id: number) => void;
  selectedId: number | null;
};

// ✅ memo: skip re-render when props are shallow-equal
const ProductList = memo(function ProductList({ items, onSelect, selectedId }: Props) {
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
});

export default function Solution() {
  const [filter, setFilter] = useState("");
  const [note, setNote] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // ✅ The input updates immediately (urgent); the list catches up in the background (non-urgent).
  const deferredFilter = useDeferredValue(filter);
  const isStale = filter !== deferredFilter;

  // ✅ Only recompute when the (deferred) filter changes — typing in `note` is free now.
  const items = useMemo(() => slowFilter(deferredFilter), [deferredFilter]);

  // ✅ Same function identity across renders → memo(ProductList) can bail out.
  const onSelect = useCallback((id: number) => setSelectedId(id), []);

  return (
    <>
      <div className="ok">
        ✅ Unrelated typing no longer touches the list; filter typing stays responsive. With the React Compiler
        enabled, most of this memoization is generated for you.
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
        <p className="hint">
          {items.length} products {isStale && "(updating…)"}
        </p>
        <div style={{ opacity: isStale ? 0.5 : 1, transition: "opacity .2s" }}>
          <ProductList items={items} onSelect={onSelect} selectedId={selectedId} />
        </div>
      </div>
    </>
  );
}
