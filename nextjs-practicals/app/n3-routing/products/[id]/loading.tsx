// Automatically wraps page.tsx in <Suspense fallback={<Loading />}>
export default function Loading() {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div className="skeleton" style={{ minHeight: 24, width: 200 }} />
      <div className="skeleton" />
    </div>
  );
}
