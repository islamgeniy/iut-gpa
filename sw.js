// Retire the previously installed offline worker without clearing user data.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim()
  await caches.delete('iut-gpa-shell-2.5.0')
  await self.registration.unregister()
})()))
