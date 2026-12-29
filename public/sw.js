// Self-destructing service worker to clean up legacy Jekyll cache
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (names) {
        return Promise.all(
          names.filter(function (name) {
            return !name.startsWith('mity-');
          }).map(function (name) {
            return caches.delete(name);
          })
        );
      })
      .then(function () {
        return self.registration.unregister();
      })
      .then(function () {
        return self.clients.matchAll({ type: 'window' });
      })
      .then(function (clients) {
        clients.forEach(function (client) {
          if ('navigate' in client && !new URL(client.url).pathname.startsWith('/mity-presentations/')) {
            client.navigate(client.url);
          }
        });
      })
  );
});
