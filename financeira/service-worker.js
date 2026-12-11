'use strict';
const CACHE = 'missao-financeira-v1';
const FILES = [
  './', './index.html', './css/style.css?v=1', './js/app.js?v=1',
  './js/questions.js?v=1', './js/lessons.js?v=1',
  './assets/lumi.svg', './assets/icon-192.png', './assets/icon-512.png', './manifest.json'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('missao-financeira-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  if (event.request.mode === 'navigate') { event.respondWith(fetch(event.request).catch(() => caches.match('./index.html'))); return; }
  event.respondWith(caches.match(event.request).then(c => c || fetch(event.request)));
});
