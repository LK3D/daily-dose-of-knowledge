// Erst Netz, dann Speicher: Neue Themen sind sofort da, und ohne Internet geht es trotzdem.
const SPEICHER = "daily-dose-3";
const GRUND = ["./", "index.html", "app.css", "designs.css", "app.js", "stand.js", "spiele.js", "designs.js", "grafik.js", "manifest.webmanifest", "themen/liste.js", "themen/ideen.js",
  "icons/icon-180.png", "icons/icon-192.png", ...["sofia", "sofia-schmal", "b612", "b612-fett", "sharetech", "vt323", "anybody", "instrument", "shantell"].map((s) => `fonts/${s}.woff2`)];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(SPEICHER);
    await c.addAll(GRUND.map((d) => new Request(d, { cache: "reload" })));
    // Alle Themen aus der Liste gleich mitnehmen.
    const liste = await (await c.match("themen/liste.js")).text();
    const ids = [...liste.matchAll(/\{"id":"([\w-]+)"/g)].flatMap((m) => [`themen/${m[1]}.js`, `themen/mehr/${m[1]}.js`]);
    await Promise.allSettled(ids.map((d) => c.add(new Request(d, { cache: "reload" }))));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("daily-dose-") && n !== SPEICHER).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(SPEICHER), da = await c.match(e.request, { ignoreSearch: true });
    if (da && u.pathname.includes("/fonts/")) return da;
    const netz = fetch(e.request, { cache: "no-cache" }).then((a) => { if (a.ok) c.put(u.origin + u.pathname, a.clone()); return a; });
    if (!da) return netz;
    netz.catch(() => {});
    return Promise.race([netz.catch(() => da), new Promise((ok) => setTimeout(() => ok(da), 2500))]);
  })());
});
