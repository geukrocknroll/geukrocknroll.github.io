const version="geuk-bf3ff859d39a2d", files=["192.png","512.png","assets/black-han-sans-korean-400-normal-BRSjNtUw.woff2","assets/black-han-sans-korean-400-normal-B_VfM2lb.woff","assets/index-ChgCxhnN.css","assets/index-rrLaXeEO.js","assets/jua-korean-400-normal-Dr8ebh5I.woff","assets/jua-korean-400-normal-WRlc2lCz.woff2","fold.webp","game.webmanifest","hit.wav","index.html","licenses.txt","mok.svg","pop.m4a","rock.m4a","sky.webp","stage.webp"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(version);
      for (let i = 0; i < files.length; i += 24)
        await cache.addAll(
          files
            .slice(i, i + 24)
            .map(
              (f) =>
                new Request(new URL(f, self.registration.scope), {
                  cache: "reload",
                }),
            ),
        );
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith("geuk-") && k !== version) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  if (
    e.request.method !== "GET" ||
    !e.request.url.startsWith(self.registration.scope)
  )
    return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(version);
      const response = await cache.match(
        e.request.mode === "navigate" ? "./index.html" : e.request,
        { ignoreSearch: true, ignoreVary: true },
      );
      return response || fetch(e.request);
    })(),
  );
});
