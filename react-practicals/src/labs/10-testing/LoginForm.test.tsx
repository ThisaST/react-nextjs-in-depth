import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

describe("LoginForm (exercise)", () => {
  it("renders email, password and a submit button", () => {
    render(<LoginForm onLogin={vi.fn()} />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });

  it("shows an error for an invalid email", async () => {
    const user = userEvent.setup();
    render(<LoginForm onLogin={vi.fn()} />);
    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.click(screen.getByRole("button", { name: /log in/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);
  });

  // 👇 YOUR TURN — replace it.todo with real tests
  it.todo("shows an error when the password is shorter than 8 characters");
  it.todo("calls onLogin with email and password when the form is valid");
  it.todo("disables the button while the login request is in flight");
});
