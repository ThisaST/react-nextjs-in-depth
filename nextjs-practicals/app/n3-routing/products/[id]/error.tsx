"use client"; // error boundaries must be client components

// Automatically wraps page.tsx in an Error Boundary. The layout above stays alive.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div>
      <h2>Something went wrong loading this product</h2>
      {/* In production, error.message is hidden for server errors; use the digest to find it in logs */}
      <p className="error-text">{error.message}</p>
      <p className="hint">digest: {error.digest ?? "n/a"}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
