import { useState } from "react";
import { useRenderCount } from "../../lib/useRenderCount";

type Item = { id: number; text: string; done: boolean };

export default function Solution() {
  const renders = useRenderCount();
  const [count, setCount] = useState(0);
  const [items, setItems] = useState<Item[]>([{ id: 1, text: "Learn JSX", done: true }]);

  function addThree() {
    // ✅ Updater functions form a queue: 0 → 1 → 2 → 3. One batched re-render.
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  function addItem() {
    // ✅ New array → new reference → React re-renders.
    setItems((prev) => [...prev, { id: Date.now(), text: `Task #${prev.length + 1}`, done: false }]);
  }

  function toggle(id: number) {
    // ✅ New array AND a new object for the changed item. Unchanged items keep their reference.
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  }

  // ✅ Derived state: computed during render, never stored.
  const doneCount = items.filter((i) => i.done).length;

  return (
    <>
      <div className="ok">
        ✅ Updater functions + immutable updates. Note: one +3 click = one render (batching). In DEV the badge may
        jump by 2 per render because StrictMode renders twice on purpose.
      </div>

      <div className="panel">
        <h3>
          Counter <span className="badge">renders: {renders}</span>
        </h3>
        <div className="row">
          <button onClick={() => setCount((c) => c + 1)}>+1</button>
          <button className="primary" onClick={addThree}>+3</button>
          <strong style={{ fontSize: 24 }}>{count}</strong>
        </div>
      </div>

      <div className="panel">
        <h3>
          Todo items ({doneCount}/{items.length} done)
        </h3>
        <button onClick={addItem}>Add item</button>
        <ul className="clean" style={{ marginTop: 12 }}>
          {items.map((i) => (
            <li key={i.id} className="row">
              <span style={{ textDecoration: i.done ? "line-through" : "none" }}>{i.text}</span>
              <button onClick={() => toggle(i.id)}>Toggle done</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
