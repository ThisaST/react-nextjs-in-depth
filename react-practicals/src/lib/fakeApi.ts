// A fake backend so the labs work offline. Random latency makes race conditions visible.

export type User = { id: number; name: string; role: string };

const USERS: User[] = [
  "Ada Lovelace:Engineer", "Alan Turing:Engineer", "Grace Hopper:Admiral", "Linus Torvalds:Maintainer",
  "Margaret Hamilton:Director", "Dennis Ritchie:Engineer", "Barbara Liskov:Professor", "Ken Thompson:Engineer",
  "Katherine Johnson:Mathematician", "Tim Berners-Lee:Inventor", "Brendan Eich:Engineer", "Jordan Walke:Engineer",
  "Dan Abramov:Engineer", "Sophie Alpert:Manager", "Guillermo Rauch:CEO", "Evan You:Creator",
].map((s, i) => {
  const [name, role] = s.split(":");
  return { id: i + 1, name, role };
});

const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });

/** Slower for SHORT queries — so typing "a" → "ad" makes the "a" response arrive LAST. */
export async function searchUsers(query: string, signal?: AbortSignal): Promise<User[]> {
  const delay = Math.max(150, 1200 - query.length * 350) + Math.random() * 200;
  await sleep(delay, signal);
  const q = query.toLowerCase();
  return USERS.filter((u) => u.name.toLowerCase().includes(q));
}

export async function getUser(id: number, signal?: AbortSignal): Promise<User> {
  await sleep(400 + Math.random() * 400, signal);
  const user = USERS.find((u) => u.id === id);
  if (!user) throw new Error(`User ${id} not found`);
  return user;
}

export function makeProducts(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1} ${["Lamp", "Chair", "Desk", "Mug", "Pen", "Book"][i % 6]}`,
    price: Math.round((((i * 9301 + 49297) % 233280) / 233280) * 200 + 5),
  }));
}
