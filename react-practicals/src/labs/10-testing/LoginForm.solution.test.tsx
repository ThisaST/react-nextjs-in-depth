import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

function setup(onLogin = vi.fn().mockResolvedValue(undefined)) {
  const user = userEvent.setup();
  render(<LoginForm onLogin={onLogin} />);
  return {
    user,
    onLogin,
    email: screen.getByLabelText(/email/i),
    password: screen.getByLabelText(/password/i),
    submit: screen.getByRole("button", { name: /log in/i }),
  };
}

describe("LoginForm (solution)", () => {
  it("shows an error when the password is shorter than 8 characters", async () => {
    const { user, email, password, submit, onLogin } = setup();
    await user.type(email, "ada@example.com");
    await user.type(password, "short");
    await user.click(submit);
    expect(screen.getByRole("alert")).toHaveTextContent(/at least 8/i);
    expect(onLogin).not.toHaveBeenCalled();
  });

  it("calls onLogin with email and password when the form is valid", async () => {
    const { user, email, password, submit, onLogin } = setup();
    await user.type(email, "ada@example.com");
    await user.type(password, "supersecret");
    await user.click(submit);
    expect(onLogin).toHaveBeenCalledWith({ email: "ada@example.com", password: "supersecret" });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("disables the button while the login request is in flight", async () => {
    let resolve!: () => void;
    const pending = new Promise<void>((r) => (resolve = r));
    const { user, email, password, submit } = setup(vi.fn().mockReturnValue(pending));

    await user.type(email, "ada@example.com");
    await user.type(password, "supersecret");
    await user.click(submit);

    expect(screen.getByRole("button", { name: /logging in/i })).toBeDisabled();
    resolve();
    expect(await screen.findByRole("button", { name: /log in/i })).toBeEnabled();
  });

  it("shows a friendly error when login fails", async () => {
    const { user, email, password, submit } = setup(vi.fn().mockRejectedValue(new Error("401")));
    await user.type(email, "ada@example.com");
    await user.type(password, "supersecret");
    await user.click(submit);
    expect(await screen.findByRole("alert")).toHaveTextContent(/login failed/i);
  });
});
