const CACHE_NAME = 'diario-de-bordo-v1';

const urlsToCache = [
    '/',
    '/index.html',
    '/styles.css',
    '/manifest.json',
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                reponse || fetch(event.request);
            })
    );
});