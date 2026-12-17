import { useState } from "react";

type Todo = { id: number; name: string };
let nextId = 4;

function Row({ name }: { name: string }) {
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

export default function Solution() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Carol" },
  ]);
  const [userId, setUserId] = useState("alice");

  return (
    <>
      <div className="ok">
        ✅ Stable keys = React moves the existing DOM nodes (and their state) instead of re-labelling them. Changing a
        key on purpose = "this is a different thing, start fresh".
      </div>

      <div className="panel">
        <h3>Stable id as key</h3>
        <div className="row">
          <button onClick={() => setTodos([{ id: nextId, name: `Guest ${nextId++}` }, ...todos])}>Add to top</button>
          <button onClick={() => setTodos([...todos].reverse())}>Reverse</button>
        </div>
        <ul className="clean" style={{ marginTop: 12 }}>
          {todos.map((todo) => (
            <Row key={todo.id} name={todo.name} />
          ))}
        </ul>
      </div>

      <div className="panel">
        <h3>Reset state with key</h3>
        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
          <option value="alice">alice</option>
          <option value="bob">bob</option>
        </select>
        <div style={{ marginTop: 12 }}>
          <Chat key={userId} userId={userId} />
        </div>
      </div>
    </>
  );
}
