import { useState, type FormEvent } from "react";

const fakeSignup = (data: { name: string; email: string }) =>
  new Promise<string>((r) => setTimeout(() => r(`Welcome, ${data.name}!`), 1200));

export default function Exercise() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [signups, setSignups] = useState(0);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO 1: validate. name required, email must include "@". Store errors in state & render them.
    // TODO 2: focus the first invalid input using useRef.
    // TODO 3: track `pending` and disable the button while submitting.
    const msg = await fakeSignup({ name, email });
    setSignups((n) => n + 1);
    setMessage(msg);
  }

  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Validate: name required, email contains <code>@</code>. Show inline errors.</li>
          <li>On submit, focus the first invalid field with <code>useRef</code>.</li>
          <li>Spam-click submit: you get duplicate signups. Disable the button while pending.</li>
        </ol>
      </div>

      <form className="panel" onSubmit={handleSubmit} style={{ display: "grid", gap: 12, maxWidth: 380 }}>
        <h3>Sign up</h3>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button className="primary" type="submit">Create account</button>
        <p>{message}</p>
        <p className="hint">Total signups sent: {signups}</p>
      </form>
    </>
  );
}
