// VNQuest service worker: lưu giao diện để mở nhanh và dùng khi mất mạng.
const CACHE = "vnquest-v9";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  // Máy còn giữ bản cũ (v1 đến v8) thì tự mở lại trang một lần để nhận bản mới.
  e.waitUntil((async () => {
    const ks = await caches.keys(), old = ks.some((k) => /^vnquest-v[1-8]$/.test(k));
    await Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
    if (old) for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return;
  // Ưu tiên bản mới từ mạng, mất mạng thì dùng bản đã lưu.
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => { if (r.ok && !u.search) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html"))));
});
