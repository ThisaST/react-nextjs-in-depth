"use server";
// Every exported async function here becomes a Server Action:
// the client gets a reference, calling it does a POST to the server. No API route needed.

import { revalidatePath } from "next/cache";
import { addEntry } from "@/lib/db";

export type SignState = { error?: string; ok?: boolean };

export async function signGuestbook(_prev: SignState, formData: FormData): Promise<SignState> {
  // ⚠️ Treat this like a public API endpoint: validate EVERYTHING, check auth/permissions here.
  const name = String(formData.get("name") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2) return { error: "Name must be at least 2 characters." };
  if (message.length < 3 || message.length > 140) return { error: "Message must be 3–140 characters." };

  await addEntry(name, message);

  // Tell Next the cached HTML for this page is stale → re-render with the new entry.
  revalidatePath("/n5-server-actions");
  return { ok: true };
}
