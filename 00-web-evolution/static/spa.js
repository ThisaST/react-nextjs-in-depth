// A ~40-line "framework": a router + views + state.
// This is roughly the problem React (and React Router / Next.js) solve for you — at scale.

document.getElementById("loaded").textContent = new Date().toLocaleTimeString();

// --- state that survives navigation ---
let clicks = 0;
const btn = document.getElementById("c");
btn.onclick = () => { clicks++; btn.textContent = `Clicked ${clicks} times`; };

// --- views: functions that turn data into HTML ---
const views = {
  "/spa": async () => `<h1>Home</h1><p>One HTML document. Many "pages".</p>`,
  "/spa/about": async () => `<h1>About</h1><p>The URL changed, but the browser never reloaded.</p>`,
  "/spa/products": async () => {
    const products = await fetch("/api/products").then((r) => r.json());
    const items = products
      .map((p) => `<li><a href="/spa/products/${p.id}" data-link>${p.name}</a> — $${p.price}</li>`)
      .join("");
    return `<h1>Products</h1><ul>${items}</ul>`;
  },
};

async function render() {
  const path = location.pathname.replace(/\/$/, "") || "/spa";
  const view = document.getElementById("view");
  view.innerHTML = `<p class="hint">Loading…</p>`;

  const detail = path.match(/^\/spa\/products\/(\d+)$/);
  if (detail) {
    const p = await fetch(`/api/products/${detail[1]}`).then((r) => r.json());
    view.innerHTML = `<h1>${p.name}</h1><p>Price: $${p.price}</p><a href="/spa/products" data-link>← back</a>`;
    return;
  }
  view.innerHTML = views[path] ? await views[path]() : `<h1>404</h1>`;
}

// --- the router: intercept clicks, update the URL, re-render ---
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-link]");
  if (!a) return;
  e.preventDefault();                       // 1. stop the full-page navigation
  history.pushState({}, "", a.href);        // 2. change the URL bar ourselves
  render();                                 // 3. draw the new view
});
window.addEventListener("popstate", render); // back / forward buttons

render();

// 🤔 Now imagine 200 views, shared state, forms, and DOM updates done by hand
//    with innerHTML everywhere. That pain is why React exists.
