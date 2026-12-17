import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { RenderCount } from "../../lib/RenderCount";

type Theme = "light" | "dark";
type User = { name: string; role: string };
type AppValue = { theme: Theme; toggleTheme: () => void; user: User; now: Date };

// 🐛 One context for everything: theme, user AND a clock that ticks every second.
const AppContext = createContext<AppValue | null>(null);

function useApp() {
  const ctx = use(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const user = { name: "Ada Lovelace", role: "Engineer" }; // 🐛 a brand-new object every render

  // 🐛 A new value object every second → EVERY consumer re-renders every second.
  return (
    <AppContext value={{ theme, toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")), user, now }}>
      {children}
    </AppContext>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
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
  const { user } = useApp(); // only needs the user… but re-renders on every tick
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
  const { theme } = useApp();
  return (
    <div className={`card themed ${theme}`}>
      <h4>
        ThemedPanel <RenderCount />
      </h4>
      <p>I am painted in the {theme} theme.</p>
    </div>
  );
}

function Clock() {
  const { now } = useApp();
  return (
    <div className="card">
      <h4>
        Clock <RenderCount />
      </h4>
      <p className="mono">{now.toLocaleTimeString()}</p>
    </div>
  );
}

export default function Exercise() {
  return (
    <>
      <div className="task">
        <strong>Your tasks</strong>
        <ol>
          <li>Watch the ⟳ counters. Only <code>Clock</code> needs to change every second. Who else does?</li>
          <li>Split <code>AppContext</code> into a <code>ThemeContext</code> and a <code>UserContext</code>.</li>
          <li>
            Stabilise each value: <code>useMemo</code> for the theme value, <code>useCallback</code> for{" "}
            <code>toggleTheme</code>, and a constant (or <code>useMemo</code>) for the user.
          </li>
          <li>The clock is not shared state at all. Move it down into <code>Clock</code> (state colocation).</li>
          <li>Done when only Clock ticks, and toggling the theme re-renders only the theme readers.</li>
        </ol>
      </div>
      <AppProvider>
        <div className="grid">
          <ThemeToggle />
          <UserBadge />
          <ThemedPanel />
          <Clock />
        </div>
      </AppProvider>
    </>
  );
}
