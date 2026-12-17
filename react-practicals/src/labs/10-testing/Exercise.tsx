import { useState } from "react";
import { LoginForm } from "./LoginForm";

export default function Exercise() {
  const [log, setLog] = useState<string[]>([]);
  return (
    <>
      <div className="task">
        <strong>Your tasks</strong> — this lab happens in the terminal:
        <ol>
          <li>Run <code>npm test</code> in <code>react-practicals/</code>.</li>
          <li>Open <code>src/labs/10-testing/LoginForm.test.tsx</code> and turn the three <code>it.todo</code> into real tests.</li>
          <li>Use <code>getByRole</code> / <code>getByLabelText</code> + <code>userEvent</code>. No test ids, no internal state.</li>
        </ol>
      </div>
      <LoginForm
        onLogin={async ({ email }) => {
          await new Promise((r) => setTimeout(r, 800));
          setLog((l) => [...l, `Logged in as ${email}`]);
        }}
      />
      <ul className="clean">{log.map((l, i) => <li key={i}>{l}</li>)}</ul>
    </>
  );
}
