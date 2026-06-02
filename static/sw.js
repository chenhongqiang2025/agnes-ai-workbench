const CACHE_NAME = 'agnes-ai-v3.1';
const urlsToCache = [
  '/agnes-ai-workbench/',
  '/agnes-ai-workbench/static/manifest.json',
  '/agnes-ai-workbench/static/icon-192.png',
  '/agnes-ai-workbench/static/icon-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(urlsToCache))); self.skipWaiting(); });
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });
