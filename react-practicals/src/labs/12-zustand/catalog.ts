export type Product = { id: number; name: string; price: number; emoji: string };
export type CartItem = Product & { qty: number };

export const catalog: Product[] = [
  { id: 1, name: "Flat white", price: 4, emoji: "☕" },
  { id: 2, name: "Croissant", price: 3, emoji: "🥐" },
  { id: 3, name: "Orange juice", price: 5, emoji: "🧃" },
  { id: 4, name: "Banana bread", price: 4, emoji: "🍌" },
];
