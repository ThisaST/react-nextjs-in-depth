import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Manrope } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// next/font downloads the fonts at build time and self-hosts them: no layout shift, no request to Google at runtime.
const heading = Manrope({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Root layout: wraps EVERY page, never re-mounts on navigation (state + DOM survive).
export const metadata: Metadata = {
  title: { default: "Next.js Practicals", template: "%s · Next.js Practicals" },
  description: "Server Components, rendering strategies, routing, streaming and Server Actions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <header className="topbar">
          {/* <Link> = SPA-style client navigation + automatic prefetching */}
          <Link href="/" className="brand">
            <span className="brand-mark">▲</span> Next.js Practicals
          </Link>
          <nav>
            <Link href="/n1-server-components">N1 RSC</Link>
            <Link href="/n2-rendering">N2 Rendering</Link>
            <Link href="/n3-routing/products">N3 Routing</Link>
            <Link href="/n4-streaming">N4 Streaming</Link>
            <Link href="/n5-server-actions">N5 Actions</Link>
            <a href="/api/products">N6 API</a>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
