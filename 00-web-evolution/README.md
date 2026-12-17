# Practical 00 — How we got here: MPA → SPA

> **Analogy:** An MPA is a **restaurant that brings you a brand-new table** every time you order a dish.
> An SPA is a **restaurant that keeps your table** and just brings new plates.

## Run it

```bash
node server.js
```

Open two tabs side by side:

| Tab | URL |
| --- | --- |
| Multi-Page App | http://localhost:4000/mpa |
| Single-Page App | http://localhost:4000/spa |

Open **DevTools → Network** in both. Every request has 300 ms of artificial latency so you can *feel* it.

## Try this (5 min)

1. In each tab, click the counter button 5 times, then click **Products**.
   - MPA: counter resets to 0. Why? The whole document (and its JS memory) was thrown away.
   - SPA: counter keeps its value. The document was never replaced.
2. Look at the Network tab.
   - MPA: every click downloads a full HTML **document** (header, nav, CSS link, scripts… again).
   - SPA: after the first load, clicks only fetch small **JSON** (`/api/products`) — or nothing at all.
3. Watch the "Server built this page at…" banner. In the MPA it changes on every click.
4. Press the browser **Back** button in the SPA. It still works — see `popstate` in `static/spa.js`.
5. Turn off JavaScript (DevTools → ⌘⇧P → "Disable JavaScript") and reload both.
   - MPA still works. SPA shows nothing. ← this trade-off is why Next.js brings the server back.

## Read the code

- `server.js` → `mpaLayout()` — the server builds a full page per request.
- `static/spa.js` — a ~40-line router: `preventDefault` → `history.pushState` → `render()`.

## Discussion

| | MPA (classic: PHP, JSP, ASP.NET WebForms, Rails views) | SPA (React, Vue, Angular) |
| --- | --- | --- |
| Who builds HTML? | Server, per request | Browser (JS), from data |
| Navigation | Full page reload | Swap the view, keep the page |
| State between pages | Lost (unless cookies/session) | Kept in memory |
| First load | Fast, small | Slower (download JS bundle) |
| Later navigation | Slow-ish (full round trip) | Instant-feeling |
| SEO / no-JS | Great out of the box | Hard (empty HTML shell) |
| Backend coupling | HTML + logic mixed | Clean API boundary (JSON) — same API serves web + mobile |

**Key takeaway:** SPAs moved rendering into the browser. That gave us app-like UX, but cost us first-load
speed and SEO. Next.js (end of the session) is the industry's answer: render on the server *and* keep the SPA feel.
