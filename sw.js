self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'Spolujízda', body: 'Vyrazil jsem!' };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      tag: 'spolujizda-push'
    })
  );
});
