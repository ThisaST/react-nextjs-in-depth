import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: (error: Error, reset: () => void) => ReactNode };
type State = { error: Error | null };

// Error boundaries are still class components (no hook equivalent yet).
// In production you'd usually use the `react-error-boundary` package, which wraps this.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error }; // switch to fallback UI on the next render
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Production: send to Sentry / Datadog / your logger here.
    console.error("Caught by ErrorBoundary:", error, info.componentStack);
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (error) {
      return this.props.fallback ? (
        this.props.fallback(error, this.reset)
      ) : (
        <div className="error-box">
          <strong>Something broke in this section.</strong>
          <pre>{error.message}</pre>
          <button onClick={this.reset}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}
