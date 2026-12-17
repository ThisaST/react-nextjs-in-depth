// Practical 00 — MPA vs SPA, side by side, zero dependencies.
// Run: node server.js   then open http://localhost:4000
//
//   /mpa/*  -> Multi-Page App: the SERVER builds a whole new HTML page for every click.
//   /spa/*  -> Single-Page App: the server sends ONE shell; JavaScript swaps the view.
//   /api/*  -> JSON the SPA asks for (data only, no HTML).

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = process.env.PORT || 4000;

const products = [
  { id: 1, name: "Mechanical Keyboard", price: 120 },
  { id: 2, name: "4K Monitor", price: 340 },
  { id: 3, name: "Noise-cancelling Headphones", price: 210 },
];

let serverRenders = 0;

// ---------- MPA: every route returns a complete HTML document ----------
function mpaLayout(title, body) {
  serverRenders++;
  return `<!doctype html>
<html><head><meta charset="utf-8"><title>${title} · MPA</title>
<link rel="stylesheet" href="/static/style.css"></head>
<body class="mpa">
  <header>
    <strong>🏛️ MPA Shop</strong>
    <nav><a href="/mpa">Home</a><a href="/mpa/products">Products</a><a href="/mpa/about">About</a></nav>
  </header>
  <div class="banner">Server built this whole page at <b>${new Date().toLocaleTimeString()}</b>
    (render #${serverRenders}). Watch the browser tab spinner + the Network tab on every click.</div>
  <main>${body}</main>
  <aside>
    <p>Client-side counter (lives in this page's JS memory):</p>
    <button id="c">Clicked 0 times</button>
    <p class="hint">Click it a few times, then navigate. It resets — the page was thrown away.</p>
  </aside>
  <script>
    let n = 0; const b = document.getElementById('c');
    b.onclick = () => { n++; b.textContent = 'Clicked ' + n + ' times'; };
  </script>
</body></html>`;
}

function mpaRoute(url) {
  if (url === "/mpa" || url === "/mpa/") return mpaLayout("Home", "<h1>Home</h1><p>Welcome to the 2005-style shop.</p>");
  if (url === "/mpa/about") return mpaLayout("About", "<h1>About</h1><p>Every link = a brand new document from the server.</p>");
  if (url === "/mpa/products") {
    const list = products.map((p) => `<li><a href="/mpa/products/${p.id}">${p.name}</a> — $${p.price}</li>`).join("");
    return mpaLayout("Products", `<h1>Products</h1><ul>${list}</ul>`);
  }
  const m = url.match(/^\/mpa\/products\/(\d+)$/);
  if (m) {
    const p = products.find((x) => x.id === Number(m[1]));
    if (p) return mpaLayout(p.name, `<h1>${p.name}</h1><p>Price: $${p.price}</p><a href="/mpa/products">← back</a>`);
  }
  return null;
}

// ---------- server ----------
http
  .createServer((req, res) => {
    const url = req.url.split("?")[0];
    console.log(`${req.method} ${url}`);

    // Artificial latency so the difference is visible
    const delay = url.startsWith("/static") ? 0 : 300;

    setTimeout(() => {
      if (url === "/") {
        res.writeHead(302, { Location: "/mpa" });
        return res.end();
      }
      if (url.startsWith("/mpa")) {
        const html = mpaRoute(url);
        res.writeHead(html ? 200 : 404, { "Content-Type": "text/html" });
        return res.end(html || "<h1>404</h1>");
      }
      if (url === "/api/products") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(products));
      }
      const apiMatch = url.match(/^\/api\/products\/(\d+)$/);
      if (apiMatch) {
        const p = products.find((x) => x.id === Number(apiMatch[1]));
        res.writeHead(p ? 200 : 404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(p || { error: "not found" }));
      }
      if (url.startsWith("/static/")) {
        const file = path.join(__dirname, "static", path.basename(url));
        const type = file.endsWith(".css") ? "text/css" : "text/javascript";
        return fs.readFile(file, (err, data) => {
          res.writeHead(err ? 404 : 200, { "Content-Type": type });
          res.end(data);
        });
      }
      if (url.startsWith("/spa")) {
        // SPA: whatever the URL, send the SAME shell. JS decides what to show.
        return fs.readFile(path.join(__dirname, "spa.html"), (err, data) => {
          res.writeHead(200, { "Content-Type": "text/html" });
          res.end(data);
        });
      }
      res.writeHead(404);
      res.end("Not found");
    }, delay);
  })
  .listen(PORT, () => {
    console.log(`\n  MPA → http://localhost:${PORT}/mpa\n  SPA → http://localhost:${PORT}/spa\n`);
  });
