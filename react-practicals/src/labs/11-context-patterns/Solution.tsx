import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { RenderCount } from "../../lib/RenderCount";

type Theme = "light" | "dark";
type User = { name: string; role: string };

// ✅ One context per concern, so a change only reaches the components that read it.
const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void } | null>(null);
const UserContext = createContext<User | null>(null);

// A tiny helper: every context gets a hook that fails loudly outside its provider.
function useRequired<T>(value: T | null, name: string): T {
  if (value === null) throw new Error(`${name} must be used inside its provider`);
  return value;
}
const useTheme = () => useRequired(use(ThemeContext), "useTheme");
const useUser = () => useRequired(use(UserContext), "useUser");

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const toggleTheme = useCallback(() => setTheme((t) => (t === "light" ? "dark" : "light")), []);
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]); // ✅ same object until theme changes
  return <ThemeContext value={value}>{children}</ThemeContext>;
}

const ADA: User = { name: "Ada Lovelace", role: "Engineer" }; // ✅ module constant: never changes identity

function UserProvider({ children }: { children: ReactNode }) {
  return <UserContext value={ADA}>{children}</UserContext>;
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="card">
      <h4>
        ThemeToggle <RenderCount />
      </h4>
      <button onClick={toggleTheme}>Switch to {theme === "light" ? "dark" : "light"}</button>
    </div>
  );
}

function UserBadge() {
  const user = useUser();
  return (
    <div className="card">
      <h4>
        UserBadge <RenderCount />
      </h4>
      <p>
        👤 {user.name} · {user.role}
      </p>
    </div>
  );
}

function ThemedPanel() {
  const { theme } = useTheme();
  return (
    <div className={`card themed ${theme}`}>
      <h4>
        ThemedPanel <RenderCount />
      </h4>
      <p>I am painted in the {theme} theme.</p>
    </div>
  );
}

// ✅ The clock owns its own state. Nobody else re-renders when it ticks.
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="card">
      <h4>
        Clock <RenderCount />
      </h4>
      <p className="mono">{now.toLocaleTimeString()}</p>
    </div>
  );
}

export default function Solution() {
  return (
    <>
      <div className="ok">
        ✅ Only <code>Clock</code> ticks. Toggling the theme re-renders <code>ThemeToggle</code> and{" "}
        <code>ThemedPanel</code>, never <code>UserBadge</code>.
      </div>
      <UserProvider>
        <ThemeProvider>
          <div className="grid">
            <ThemeToggle />
            <UserBadge />
            <ThemedPanel />
            <Clock />
          </div>
        </ThemeProvider>
      </UserProvider>
    </>
  );
}
