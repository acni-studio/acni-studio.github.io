// Retire the incorrectly deployed root Action Desk service worker.
// Do not modify application storage or other service-worker registrations.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('acni-action-desk-v4-3');
    await self.registration.unregister();
  })());
});
// Intentionally no fetch listener: requests use the network.
