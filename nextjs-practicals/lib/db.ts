import "server-only"; // ⛔ importing this file from a Client Component is a build error

// A pretend database. In real life: Prisma / Drizzle / a fetch to your backend.
export type Product = { id: string; name: string; price: number; description: string };

const products: Product[] = [
  { id: "keyboard", name: "Mechanical Keyboard", price: 120, description: "Clicky, loud, and beloved." },
  { id: "monitor", name: "4K Monitor", price: 340, description: "Every pixel, sharper." },
  { id: "headphones", name: "Noise-cancelling Headphones", price: 210, description: "Silence the open office." },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function getProducts() {
  await sleep(300);
  return products;
}

export async function getProduct(id: string) {
  await sleep(300);
  return products.find((p) => p.id === id) ?? null;
}

export async function getSlowRecommendations() {
  await sleep(2500);
  return ["USB-C Hub", "Desk Mat", "Monitor Arm"];
}

export async function getSlowReviews() {
  await sleep(1200);
  return [
    { author: "Ada", text: "Changed my life." },
    { author: "Linus", text: "Acceptable." },
  ];
}

// --- guestbook for the Server Actions demo (in-memory; resets on restart) ---
export type Entry = { id: number; name: string; message: string; at: string };
const entries: Entry[] = [{ id: 1, name: "Grace", message: "Hello from the server!", at: new Date().toISOString() }];

export async function listEntries() {
  return [...entries].reverse();
}

export async function addEntry(name: string, message: string) {
  await sleep(500);
  entries.push({ id: entries.length + 1, name, message, at: new Date().toISOString() });
}
