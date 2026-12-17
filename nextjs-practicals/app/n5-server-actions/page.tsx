import { listEntries } from "@/lib/db";
import { GuestbookForm } from "./GuestbookForm";

export const metadata = { title: "N5 · Server Actions" };
export const dynamic = "force-dynamic"; // in-memory demo data; always read fresh

export default async function Page() {
  const entries = await listEntries();

  return (
    <>
      <h1>N5 · Server Actions</h1>
      <div className="task">
        <strong>Exercise</strong>
        <ol>
          <li>Sign the guestbook. Open DevTools → Network: find the POST. There&apos;s no <code>/api</code> route — it&apos;s the action.</li>
          <li>Disable JavaScript and submit again. It still works (progressive enhancement).</li>
          <li>Comment out <code>revalidatePath</code> in <code>actions.ts</code>. What happens to the list after submitting?</li>
          <li>Add a &quot;Delete&quot; button per entry using a second server action. Remember: validate + authorise on the server.</li>
        </ol>
      </div>

      <GuestbookForm />

      <section className="panel server">
        <h3>
          Entries <span className="tag server">SERVER COMPONENT</span>
        </h3>
        <ul>
          {entries.map((e) => (
            <li key={e.id}>
              <strong>{e.name}</strong>: {e.message} <span className="hint">({new Date(e.at).toLocaleTimeString()})</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
