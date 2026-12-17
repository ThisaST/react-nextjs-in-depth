// Static, but regenerated in the background at most every 10 seconds (stale-while-revalidate).
export const revalidate = 10;

export default function IsrPage() {
  return (
    <section className="panel server">
      <h1>🥐 ISR (revalidate: 10s)</h1>
      <p>
        Rendered at: <time>{new Date().toISOString()}</time>
      </p>
      <p className="hint">
        Refresh repeatedly. The first request after 10s still gets the OLD page, and triggers a rebuild in the background.
        The next request gets the new one. On-demand alternative: call <code>revalidatePath()</code> after a CMS update.
      </p>
    </section>
  );
}
