
const CACHE_PREFIX = 'mon-congelateur-';
const CACHE_NAME = 'mon-congelateur-v2';

// Fichiers indispensables au fonctionnement de l'application
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest'
];

// Installation : téléchargement des fichiers essentiels
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activation : suppression des anciennes versions du cache
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith(CACHE_PREFIX) &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Récupération des fichiers : réseau prioritaire
self.addEventListener('fetch', event => {
  const request = event.request;

  // Ne pas intercepter les requêtes autres que GET
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Ne pas intercepter les sites externes
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then(response => {
        if (response.ok) {
          const copy = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => cache.put(request, copy));
        }

        return response;
      })
      .catch(async () => {
        // En cas de coupure Internet, utiliser le cache
        const cached = await caches.match(request);

        if (cached) return cached;

        // Pour une navigation, afficher la page d'accueil
        if (request.mode === 'navigate') {
          const home = await caches.match('./index.html');
          if (home) return home;
        }

        return new Response('Fichier indisponible hors connexion', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});
