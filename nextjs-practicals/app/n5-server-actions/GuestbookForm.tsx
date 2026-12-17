"use client";

import { useActionState, useEffect, useRef } from "react";
import { signGuestbook, type SignState } from "./actions";

export function GuestbookForm() {
  const [state, formAction, pending] = useActionState<SignState, FormData>(signGuestbook, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    // action={serverFunction}: works even before JS loads (progressive enhancement)
    <form ref={formRef} action={formAction} className="panel client" style={{ display: "grid", gap: 10 }}>
      <h3>
        Sign the guestbook <span className="tag client">CLIENT FORM → SERVER ACTION</span>
      </h3>
      <label>
        Name
        <input name="name" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={2} required />
      </label>
      {state.error && <p className="error-text">{state.error}</p>}
      <button className="primary" disabled={pending}>
        {pending ? "Signing…" : "Sign"}
      </button>
    </form>
  );
}
