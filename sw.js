/* ==========================================================================
   AgriVision — Progressive Web App (PWA) Service Worker
   Strategy:
   - App shell & images: Cache-first with background refresh (instant load + offline!)
   - Supabase API & Open-Meteo weather: Always network-first (never stale auth/prices)
   ========================================================================== */

const CACHE_NAME = 'agrivision-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/supabase-config.js',
  './js/i18n.js',
  './js/data.js',
  './js/app.js',
  './js/cloud.js',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/hero-farm.jpg',
  './assets/crop-onion.jpg',
  './assets/crop-sugarcane.jpg',
  './assets/crop-pomegranate.jpg',
  './assets/crop-wheat.jpg',
  './assets/crop-tomato.jpg',
  './assets/crop-grapes.jpg',
  './assets/crop-soybean.jpg',
  './assets/crop-bajra.jpg',
  './assets/crop-cotton.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Always bypass cache for live APIs (Supabase Auth/DB & Open-Meteo Weather)
  if (
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('open-meteo.com') ||
    url.pathname.includes('/auth/')
  ) {
    return;
  }

  // Only cache same-origin static files
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
