import { LoginForm } from "./LoginForm";

export default function Solution() {
  return (
    <>
      <div className="ok">
        ✅ See <code>LoginForm.solution.test.tsx</code>. Each test reads like a user story: type, click, expect what a
        user would see. Rename every CSS class or swap state for a reducer — the tests still pass.
      </div>
      <pre className="panel" style={{ overflow: "auto", fontSize: 13 }}>{`it("calls onLogin with email and password when valid", async () => {
  const user = userEvent.setup();
  const onLogin = vi.fn().mockResolvedValue(undefined);
  render(<LoginForm onLogin={onLogin} />);

  await user.type(screen.getByLabelText(/email/i), "ada@example.com");
  await user.type(screen.getByLabelText(/password/i), "supersecret");
  await user.click(screen.getByRole("button", { name: /log in/i }));

  expect(onLogin).toHaveBeenCalledWith({
    email: "ada@example.com",
    password: "supersecret",
  });
});`}</pre>
      <LoginForm onLogin={() => new Promise((r) => setTimeout(r, 800))} />
    </>
  );
}
