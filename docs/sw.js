// No personal records, fragments or user requests in the offline cache.
const prefix = "voyage-ui-" + self.registration.scope + "-";
const name = prefix + "8127762f7d74";
const files = ["age0.webp","age1.webp","age2.webp","app.webmanifest","body-sm.avif","body-sm.webp","body.avif","body.webp","book0.webp","book1.webp","book2.webp","book3.webp","book4.webp","book5.webp","book6.webp","book7.webp","book8.webp","daily.xlsx","excel-490157d4a102.js","f100.woff2","f101.woff2","f102.woff2","f103.woff2","f104.woff2","f105.woff2","f106.woff2","f107.woff2","f108.woff2","f109.woff2","f110.woff2","f111.woff2","f112.woff2","f113.woff2","f114.woff2","f115.woff2","f116.woff2","f117.woff2","f118.woff2","f119.woff2","f21.woff2","f22.woff2","f23.woff2","f24.woff2","f25.woff2","f26.woff2","f27.woff2","f28.woff2","f29.woff2","f30.woff2","f31.woff2","f32.woff2","f33.woff2","f34.woff2","f35.woff2","f36.woff2","f37.woff2","f38.woff2","f39.woff2","f4.woff2","f40.woff2","f41.woff2","f42.woff2","f43.woff2","f44.woff2","f45.woff2","f46.woff2","f47.woff2","f48.woff2","f49.woff2","f5.woff2","f50.woff2","f51.woff2","f52.woff2","f53.woff2","f54.woff2","f55.woff2","f56.woff2","f57.woff2","f58.woff2","f59.woff2","f6.woff2","f60.woff2","f61.woff2","f62.woff2","f63.woff2","f64.woff2","f65.woff2","f66.woff2","f67.woff2","f68.woff2","f69.woff2","f70.woff2","f71.woff2","f72.woff2","f73.woff2","f74.woff2","f75.woff2","f76.woff2","f77.woff2","f78.woff2","f79.woff2","f80.woff2","f81.woff2","f82.woff2","f83.woff2","f84.woff2","f85.woff2","f86.woff2","f87.woff2","f88.woff2","f89.woff2","f90.woff2","f91.woff2","f97.woff2","f98.woff2","f99.woff2","fitness.webp","grow-sm.avif","grow-sm.webp","grow.avif","grow.webp","hero.avif","hero.webp","icon-192.png","icon-512.png","icon1.webp","icon10.webp","icon2.webp","icon3.webp","icon4.webp","icon5.webp","icon6.webp","icon7.webp","icon8.webp","icon9.webp","import-sm.avif","import-sm.webp","import.avif","import.webp","index.html","island0.webp","island1.webp","island2.webp","island3.webp","island4.webp","island5.webp","island6.webp","island7.webp","journal-a5488a3f952e.js","lantern.webp","map.avif","map.webp","meal0.webp","meal1.webp","meal2.webp","meal3.webp","mobile.avif","mobile.webp","quill.webp","shield0.webp","shield1.webp","shield2.webp","side-sm.avif","side-sm.webp","side.avif","side.webp","sky.webp","social-sm.avif","social-sm.webp","social.avif","social.webp","stock-sm.avif","stock-sm.webp","stock.avif","stock.webp","style-836a2fcaa6c8.css","template.xlsx","weather0.webp","weather1.webp","weather2.webp","weather3.webp","weather4.webp","work-sm.avif","work-sm.webp","work.avif","work.webp"];
const base = self.registration.scope;
const paths = new Set(files.map((f) => new URL(f, base).href));
self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(name);
      const queue = [...paths].filter(
        (url) => !url.endsWith(".woff2") || /f1[01][0-9]\.woff2$/.test(url),
      );
      // Refresh only the fixed shell and resources for this version. Leave the old working
      // installation in service if any essential download fails.
      async function add() {
        while (queue.length) {
          const url = queue.shift();
          if (await cache.match(url)) continue;
          let response = await fetch(url, {
            cache: "no-cache",
            credentials: "omit",
          });
          if (!response.ok) throw new Error("页面资源未完整下载");
          await cache.put(url, response);
        }
      }
      await Promise.all(Array.from({ length: 5 }, add));
      // Only take over after this version has downloaded successfully. Never reload
      // an editor automatically. Its next navigation will read the new shell.
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      // Keep the last release for open tabs which lazy-load the old workbook module.
      const previous = (await caches.keys()).filter(
        (k) => k.startsWith(prefix) && k !== name,
      );
      for (const k of previous.slice(0, -1)) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  let u = new URL(r.url);
  u.hash = "";
  u.search = "";
  const requested = u.href === base ? new URL("index.html", base).href : u.href;
  if (!paths.has(requested)) {
    const path = requested.slice(base.length);
    if (
      requested.startsWith(base) &&
      /^(?:journal|style|excel)-[0-9a-f]{12}\.(?:js|css)$/.test(path)
    ) {
      e.respondWith(
        (async () => {
          for (const key of await caches.keys())
            if (key.startsWith(prefix)) {
              const saved = await (await caches.open(key)).match(requested);
              if (saved) return saved;
            }
          return fetch(r);
        })(),
      );
    }
    return;
  }
  e.respondWith(
    (async () => {
      const cache = await caches.open(name),
        cached = await cache.match(requested);
      if (cached) return cached;
      const result = await fetch(r);
      if (result.ok && result.type === "basic")
        await cache.put(requested, result.clone());
      return result;
    })(),
  );
});
