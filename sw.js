const SHELL_CACHE = 'enresumido-shell-v1';
const FEED_CACHE = 'enresumido-feed-v1';
const IMAGE_CACHE = 'enresumido-images-v1';
const OFFLINE_AUDIO_CACHE = 'enresumido-offline-audio-v1';

const PRESERVED_CACHES = new Set([
  SHELL_CACHE,
  FEED_CACHE,
  IMAGE_CACHE,
  OFFLINE_AUDIO_CACHE,
]);

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/pwa-192.png',
  '/pwa-512.png',
];

const MAX_IMAGE_ENTRIES = 80;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !PRESERVED_CACHES.has(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function trimImageCache(cache) {
  try {
    const keys = await cache.keys();
    if (keys.length <= MAX_IMAGE_ENTRIES) return;
    const overflow = keys.length - MAX_IMAGE_ENTRIES;
    for (let i = 0; i < overflow; i += 1) {
      await cache.delete(keys[i]);
    }
  } catch {
    // Ignore trim failures
  }
}

function shouldSkipInterception(url) {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return true;
  if (url.origin !== self.location.origin) return false;

  const { pathname, searchParams } = url;
  if (pathname === '/sw.js') return true;
  if (pathname.startsWith('/api/auth/')) return true;
  if (pathname.startsWith('/api/account/')) return true;
  if (pathname.startsWith('/api/social/')) return true;
  if (pathname === '/api/stream') return true;
  if (pathname === '/api/health') return true;
  if (pathname === '/api/feed' && searchParams.get('refresh') === '1') return true;
  return false;
}

async function networkFirstShell(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === 'basic') {
      await cache.put('/index.html', response.clone());
    }
    return response;
  } catch {
    return (
      (await cache.match('/index.html')) ||
      (await cache.match('/')) ||
      new Response('Sin conexión. Abre EnResumido cuando recuperes internet.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      })
    );
  }
}

async function networkFirstFeed(request) {
  const cache = await caches.open(FEED_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      await cache.put('/api/feed', response.clone());
    }
    return response;
  } catch {
    const cached = await cache.match('/api/feed');
    if (cached) return cached;
    return new Response(JSON.stringify({ error: 'Sin conexión.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}

async function staleWhileRevalidateShell(request) {
  const cache = await caches.open(SHELL_CACHE);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.ok && response.type === 'basic') {
        cache.put(request, response.clone()).catch(() => undefined);
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }
  const fresh = await networkPromise;
  if (fresh) return fresh;
  return new Response('', { status: 504 });
}

async function cacheFirstImage(request) {
  const cache = await caches.open(IMAGE_CACHE);
  const cached = await cache.match(request);
  if (cached) {
    fetch(request)
      .then((response) => {
        if (response && (response.ok || response.type === 'opaque')) {
          cache.put(request, response.clone()).then(() => trimImageCache(cache)).catch(() => undefined);
        }
      })
      .catch(() => undefined);
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response && (response.ok || response.type === 'opaque')) {
      await cache.put(request, response.clone());
      void trimImageCache(cache);
    }
    return response;
  } catch {
    return new Response('', { status: 504 });
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (shouldSkipInterception(url)) return;

  // Navigation requests (SPA shell)
  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(networkFirstShell(request));
    return;
  }

  // Live catalog feed (non-refresh)
  if (url.origin === self.location.origin && url.pathname === '/api/feed') {
    event.respondWith(networkFirstFeed(request));
    return;
  }

  // Cover images & artwork (local and remote)
  if (request.destination === 'image') {
    event.respondWith(cacheFirstImage(request));
    return;
  }

  // Same-origin static assets (JS, CSS, manifest, icons)
  if (
    url.origin === self.location.origin &&
    (url.pathname.startsWith('/assets/') ||
      url.pathname === '/manifest.webmanifest' ||
      /\.(?:js|css|svg|png|ico|webp|woff2?)$/i.test(url.pathname))
  ) {
    event.respondWith(staleWhileRevalidateShell(request));
  }
});
