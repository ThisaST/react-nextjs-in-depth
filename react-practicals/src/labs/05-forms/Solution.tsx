import { useActionState, useRef } from "react";
import { useFormStatus } from "react-dom";

type FormState = {
  errors: { name?: string; email?: string };
  message: string;
  values: { name: string; email: string };
};

const fakeSignup = (data: { name: string; email: string }) =>
  new Promise<string>((r) => setTimeout(() => r(`Welcome, ${data.name}!`), 1200));

// Reads the pending state of the nearest parent <form>. No prop drilling needed.
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="primary" type="submit" disabled={pending}>
      {pending ? "Creating…" : "Create account"}
    </button>
  );
}

export default function Solution() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const signupCount = useRef(0); // a ref: changing it never re-renders

  // React 19: the action receives the previous state + the FormData.
  // Inputs are UNCONTROLLED — the DOM holds their values until submit.
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    async (_prev, formData) => {
      const values = {
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
      };
      const errors: FormState["errors"] = {};
      if (!values.name) errors.name = "Name is required";
      if (!values.email.includes("@")) errors.email = "Enter a valid email";

      if (errors.name) nameRef.current?.focus();
      else if (errors.email) emailRef.current?.focus();
      if (Object.keys(errors).length) return { errors, message: "", values };

      const message = await fakeSignup(values);
      signupCount.current++;
      return { errors: {}, message: `${message} (signups: ${signupCount.current})`, values: { name: "", email: "" } };
    },
    { errors: {}, message: "", values: { name: "", email: "" } },
  );

  return (
    <>
      <div className="ok">
        ✅ <code>useActionState</code> handles pending + result; <code>useFormStatus</code> disables the button;
        refs move focus. In production: React Hook Form + Zod.
      </div>

      <form className="panel" action={formAction} noValidate style={{ display: "grid", gap: 12, maxWidth: 380 }}>
        <h3>Sign up {isPending && <span className="badge">pending…</span>}</h3>
        <label>
          Name
          <input
            ref={nameRef}
            name="name"
            defaultValue={state.values.name}
            aria-invalid={!!state.errors.name}
            aria-describedby="name-error"
          />
          {state.errors.name && <span id="name-error" className="error-text">{state.errors.name}</span>}
        </label>
        <label>
          Email
          <input
            ref={emailRef}
            name="email"
            type="email"
            defaultValue={state.values.email}
            aria-invalid={!!state.errors.email}
            aria-describedby="email-error"
          />
          {state.errors.email && <span id="email-error" className="error-text">{state.errors.email}</span>}
        </label>
        <SubmitButton />
        <p>{state.message}</p>
      </form>
    </>
  );
}
