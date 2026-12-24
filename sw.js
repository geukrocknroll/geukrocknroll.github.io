const version="geuk-f6a985419bef98", files=["192.png","512.png","alarm.webp","assets/black-han-sans-korean-400-normal-BRSjNtUw.woff2","assets/black-han-sans-korean-400-normal-B_VfM2lb.woff","assets/index-Bi2zGish.js","assets/index-CSaPSO4X.css","assets/jua-korean-400-normal-Dr8ebh5I.woff","assets/jua-korean-400-normal-WRlc2lCz.woff2","bonk.wav","bowl.wav","chase.m4a","chicken.webp","fold.webp","game.webmanifest","gong.wav","guitar.webp","hit.wav","index.html","licenses.txt","live.webp","manager.webp","mok.svg","pop.m4a","resonator.webp","riff.wav","rock.m4a","sky.webp","stage.webp","stamp.wav","sunset.webp"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(version);
      for (let i = 0; i < files.length; i += 24)
        await cache.addAll(
          files.slice(i, i + 24).map(
            (f) =>
              new Request(new URL(f, self.registration.scope), {
                cache: "reload",
              }),
          ),
        );
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      const previous = (await caches.keys()).filter(
        (k) => k.startsWith("geuk-") && k !== version,
      );
      for (const k of previous) await caches.delete(k);
      await self.clients.claim();
      if (!previous.length) return;
      // Older clients have no controllerchange listener. Only reload a window
      // that explicitly opened the update link, never an ongoing game.
      for (const client of await self.clients.matchAll({ type: "window" })) {
        const url = new URL(client.url);
        if (
          url.searchParams.get("update") === "1" &&
          url.pathname === new URL(self.registration.scope).pathname
        ) {
          url.searchParams.delete("update");
          client.navigate(url.href).catch(() => {});
        }
      }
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
