// N6 · Route Handler: app/api/products/route.ts → GET /api/products
// Use these for: webhooks (Stripe, GitHub), public APIs for mobile apps, OAuth callbacks.
// For your OWN UI's mutations, prefer Server Actions (N5).

import { NextResponse, type NextRequest } from "next/server";
import { getProducts } from "@/lib/db";

export async function GET(request: NextRequest) {
  const maxPrice = Number(request.nextUrl.searchParams.get("maxPrice") ?? Infinity);
  const products = (await getProducts()).filter((p) => p.price <= maxPrice);
  return NextResponse.json({ count: products.length, products });
}

// Exercise: try /api/products?maxPrice=200 — then add a POST handler that validates a JSON body
// and returns 400 for bad input.
