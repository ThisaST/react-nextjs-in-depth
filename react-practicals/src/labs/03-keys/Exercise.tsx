import { useState } from "react";

type Todo = { id: number; name: string };
let nextId = 4;

function Row({ name }: { name: string }) {
  // Each row owns its own local state (the input value).
  const [note, setNote] = useState("");
  return (
    <li className="row">
      <strong style={{ width: 90 }}>{name}</strong>
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder={`note for ${name}`} />
    </li>
  );
}

function Chat({ userId }: { userId: string }) {
  const [draft, setDraft] = useState("");
  return (
    <label>
      Message to {userId}
      <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="type a draft…" />
    </label>
  );
}

export default function Exercise() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Carol" },
  ]);
  const [userId, setUserId] = useState("alice");

  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Type a different note into each row, then click <em>Add to top</em>. Notes shift to the wrong person!</li>
          <li>Fix: change <code>key={"{index}"}</code> to <code>key={"{todo.id}"}</code>.</li>
          <li>In the chat panel, type a draft, then switch user. The draft leaks to the other person. Fix with <code>key</code>.</li>
        </ol>
      </div>

      <div className="panel">
        <h3>Index as key 🐛</h3>
        <div className="row">
          <button onClick={() => setTodos([{ id: nextId, name: `Guest ${nextId++}` }, ...todos])}>Add to top</button>
          <button onClick={() => setTodos([...todos].reverse())}>Reverse</button>
        </div>
        <ul className="clean" style={{ marginTop: 12 }}>
          {todos.map((todo, index) => (
            <Row key={index} name={todo.name} />
          ))}
        </ul>
      </div>

      <div className="panel">
        <h3>Reset state with key 🐛</h3>
        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
          <option value="alice">alice</option>
          <option value="bob">bob</option>
        </select>
        <div style={{ marginTop: 12 }}>
          {/* Same component type at the same position → React keeps its state */}
          <Chat userId={userId} />
        </div>
      </div>
    </>
  );
}
