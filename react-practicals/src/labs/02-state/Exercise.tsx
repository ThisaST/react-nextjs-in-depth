import { useState } from "react";
import { useRenderCount } from "../../lib/useRenderCount";

type Item = { id: number; text: string; done: boolean };

export default function Exercise() {
  const renders = useRenderCount();
  const [count, setCount] = useState(0);
  const [items, setItems] = useState<Item[]>([{ id: 1, text: "Learn JSX", done: true }]);

  function addThree() {
    // 🐛 BUG: all three read the SAME snapshot of `count`.
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  function addItem() {
    // 🐛 BUG: mutation. Same array reference → React skips the re-render.
    items.push({ id: Date.now(), text: `Task #${items.length + 1}`, done: false });
    setItems(items);
  }

  function toggle(id: number) {
    // 🐛 BUG: mutating an object inside state.
    const item = items.find((i) => i.id === id)!;
    item.done = !item.done;
    setItems(items);
  }

  return (
    <>
      <div className="task">
        <strong>Fix the three bugs</strong>
        <ol>
          <li><code>+3</code> only adds 1 → use <code>setCount(c =&gt; c + 1)</code>.</li>
          <li><code>Add item</code> does nothing → return a <em>new</em> array: <code>[...items, newItem]</code>.</li>
          <li><code>Toggle</code> does nothing → <code>items.map(i =&gt; i.id === id ? {"{ ...i, done: !i.done }"} : i)</code>.</li>
        </ol>
      </div>

      <div className="panel">
        <h3>
          Counter <span className="badge">renders: {renders}</span>
        </h3>
        <div className="row">
          <button onClick={() => setCount(count + 1)}>+1</button>
          <button className="primary" onClick={addThree}>+3</button>
          <strong style={{ fontSize: 24 }}>{count}</strong>
        </div>
      </div>

      <div className="panel">
        <h3>Todo items ({items.length})</h3>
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
