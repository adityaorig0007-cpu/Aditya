const CACHE_NAME = 'intelliplan-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx' // Main entry point
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Opened cache, caching app shell');
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting(); // Activate worker immediately
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim()) // Take control of all pages
  );
});

self.addEventListener('fetch', event => {
  // We only want to handle GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(cache => {
      return cache.match(event.request).then(response => {
        // Return response from cache if found
        if (response) {
          return response;
        }

        // If not in cache, fetch from network
        return fetch(event.request).then(networkResponse => {
          // A response is a stream and can only be consumed once.
          // We need to clone it to put one copy in cache and send one to the browser.
          if (networkResponse && networkResponse.status === 200 && !event.request.url.startsWith('chrome-extension://')) {
              cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        });
      }).catch(error => {
        console.error('Fetching failed:', error);
        throw error;
      });
    })
  );
});
