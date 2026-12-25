const CACHE_NAME = "adventure-preview-v54";
const APP_SHELL = [
  "./adventure-auth-guard.js",
  "./adventure-avatars.js",
  "./adventure-home.js",
  "./adventure-language.js",
  "./adventure-tv.js",
  "./",
  "./index.html",
  "./install.html",
  "./admin.html",
  "./admin-manifest.webmanifest",
  "./assets/adventure-admin-icon.svg",
  "./account.html",
  "./profile.html",
  "./messages.html",
  "./news.html",
  "./marketplace.html",
  "./discover.html",
  "./music.html",
  "./studio.html",
  "./photo-studio.html",
  "./art-house.html",
  "./game-center.html",
  "./notifications.html",
  "./support.html",
  "./policies.html",
  "./settings.html",
  "./adventure-theme.css",
  "./adventure-theme.js",
  "./manifest.webmanifest",
  "./assets/adventure-icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // One missing optional shell file must not prevent the whole app update.
      .then(cache => Promise.allSettled(APP_SHELL.map(path => cache.add(path))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isAppCode = /\.(?:js|mjs|css|html)$/i.test(url.pathname);

  // Always prefer the latest page and app code. Fall back to the last good
  // cached copy only when the network is unavailable.
  if (event.request.mode === "navigate" || isAppCode) {
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(event.request, response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match(event.request, { ignoreSearch: true })) ||
          (event.request.mode === "navigate" ? await caches.match("./index.html") : Response.error());
      }
    })());
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});


// Background push notifications for calls and Adventure activity.
self.addEventListener("push", event => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch (_) { payload = { title: "Adventure", body: event.data ? event.data.text() : "You have a new notification." }; }
  const title = payload.title || "Adventure";
  const options = {
    body: payload.body || "You have a new notification.",
    icon: "./assets/adventure-icon.svg",
    badge: "./assets/adventure-icon.svg",
    tag: payload.tag || (payload.type === "incoming_call" ? "adventure-incoming-call" : "adventure-notification"),
    renotify: true,
    requireInteraction: payload.type === "incoming_call",
    data: { url: payload.url || "./notifications.html", type: payload.type || "activity", callId: payload.callId || null }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "./notifications.html", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.location.origin) && "focus" in client) {
        await client.focus();
        if ("navigate" in client) await client.navigate(target);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
