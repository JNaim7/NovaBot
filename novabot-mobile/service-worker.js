/* NovaBot Service Worker v4.0.0
   ─────────────────────────────────────────────────────────
   IMPORTANTE: sube CACHE_NAME cada vez que modifiques
   novabot-data.js, app.js, nlp-engine.js, wiki-integration.js,
   styles.css o cualquier asset.
   
   Mejoras v4.0:
   • Soporte para Wikipedia REST API (stale-while-revalidate)
   • Network-first para archivos críticos del proyecto
   • Cache-first para assets estáticos (imágenes, fonts)
*/

const CACHE_NAME = 'novabot-v4-0-0';
const RUNTIME_CACHE = 'novabot-runtime-v4';

const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './nlp-engine.js',
  './wiki-integration.js',
  './novabot-data.js',
  './lobo-istii.jpg',
  './buap-logo.png',
  './manifest.json',
  './icons/icon-72.png',
  './icons/icon-96.png',
  './icons/icon-128.png',
  './icons/icon-144.png',
  './icons/icon-152.png',
  './icons/icon-192.png',
  './icons/icon-384.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png'
];

// Instalar: cachear recursos
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS).catch(err => {
        console.warn('[SW] No se pudieron cachear todos los assets:', err);
      }))
      .then(() => self.skipWaiting())
  );
});

// Activar: limpiar caches viejos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch strategy
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // ─── Wikipedia API: stale-while-revalidate ───
  if (url.hostname.endsWith('wikipedia.org') && url.pathname.includes('/api/rest_v1/')) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(cache => {
        return cache.match(event.request).then(cachedResponse => {
          const fetchPromise = fetch(event.request).then(networkResponse => {
            if (networkResponse && networkResponse.ok) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          }).catch(() => cachedResponse);
          return cachedResponse || fetchPromise;
        });
      })
    );
    return;
  }

  // ─── Google Fonts: cache-first ───
  if (url.hostname.includes('googleapis.com') || url.hostname.includes('gstatic.com')) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(cache => {
        return cache.match(event.request).then(cached => {
          if (cached) return cached;
          return fetch(event.request).then(response => {
            if (response && response.ok) cache.put(event.request, response.clone());
            return response;
          });
        });
      })
    );
    return;
  }

  // ─── Archivos críticos del proyecto: network-first ───
  const isCriticalFile = url.pathname.endsWith('novabot-data.js')
                     || url.pathname.endsWith('nlp-engine.js')
                     || url.pathname.endsWith('wiki-integration.js')
                     || url.pathname.endsWith('app.js')
                     || url.pathname.endsWith('styles.css')
                     || url.pathname.endsWith('index.html');

  if (isCriticalFile) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const respClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, respClone);
          });
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // ─── Resto: cache-first con fallback a network ───
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});