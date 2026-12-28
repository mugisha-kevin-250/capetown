const CACHE_NAME = 'CapeTown-feedback-v25';
const APP_SHELL = ['/', '/index.html', '/server.html', '/CapeTown-device-sdk.js', '/menu.html', '/order.html', '/manifest.webmanifest', '/server.webmanifest', '/icon.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('CapeTown-feedback-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    await Promise.all(windows.map(client => client.navigate(client.url).catch(() => null)));
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  // The administrator page must always come directly from the server.
  // Never serve or store a cached copy of its authentication code or UI.
  if (url.pathname === '/admin.html' || request.mode === 'navigate') return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const responseForCache = response.clone();
        event.waitUntil(
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseForCache)).catch(error => {
            console.warn('CapeTown cache update skipped:', error);
          })
        );
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      throw error;
    }
  })());
});
