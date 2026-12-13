const V = "checkso-v1";
const SHELL = ["/offline.html", "/icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || u.pathname.startsWith("/api") || u.pathname.startsWith("/admin")) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).catch(() => caches.match("/offline.html")));
    return;
  }
  if (u.pathname.startsWith("/_next/static") || u.pathname.startsWith("/icons")) {
    e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => {
      const copy = res.clone();
      caches.open(V).then((c) => c.put(r, copy));
      return res;
    })));
  }
});
