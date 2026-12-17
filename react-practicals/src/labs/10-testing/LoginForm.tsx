import { useState, type FormEvent } from "react";

type Props = { onLogin: (creds: { email: string; password: string }) => Promise<void> };

export function LoginForm({ onLogin }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return setError("Please enter a valid email");
    if (password.length < 8) return setError("Password must be at least 8 characters");
    setError(null);
    setSubmitting(true);
    try {
      await onLogin({ email, password });
    } catch {
      setError("Login failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="panel" style={{ display: "grid", gap: 12, maxWidth: 340 }} noValidate>
      <h3>Log in</h3>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error && <p role="alert" className="error-text">{error}</p>}
      <button className="primary" type="submit" disabled={submitting}>
        {submitting ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
