const BUILD_VERSION = '273f74d8';
const SHELL_CACHE = 'enresumido-shell-' + BUILD_VERSION;
const FEED_CACHE = 'enresumido-feed-v3';
const COVER_CACHE = 'enresumido-covers-v2';
const FONT_CACHE = 'enresumido-fonts-v1';
const BIBLE_CACHE = 'enresumido-bible-v1';
const DICT_CACHE = 'enresumido-dict-v1';
const OFFLINE_AUDIO_CACHE = 'enresumido-offline-audio-v1';
const MAX_CACHED_COVERS = 1200;
let coverWriteCounter = 0;

const EXTERNAL_COVER_HOST_RE =
  /(?:^|\.)(?:upload\.wikimedia\.org|covers\.openlibrary\.org|books\.google\.com|mzstatic\.com|static\.tvmaze\.com|api\.openverse\.org|images\.openverse\.org)$/i;

const PRESERVED_CACHES = new Set([
  SHELL_CACHE,
  FEED_CACHE,
  COVER_CACHE,
  FONT_CACHE,
  BIBLE_CACHE,
  DICT_CACHE,
  OFFLINE_AUDIO_CACHE,
]);

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/theme-init.js',
  '/manifest.webmanifest?v=5',
  '/favicon.ico?v=5',
  '/favicon.svg?v=5',
  '/favicon-96-v5.png',
  '/apple-touch-icon-v5.png',
  '/icon-192-v5.png',
  '/icon-512-v5.png',
  '/icon-maskable-512-v5.png',
  '/audio/clip-outro.m4a',
];

const PRECACHE_ASSETS = [
  "/assets/AccountModal-R9N-SdR3.js",
  "/assets/AdminModerationModal-DEfuIqL5.js",
  "/assets/Carousel4x5Sheet-B40hkERB.js",
  "/assets/ClubFeedSection-b9AdPni-.js",
  "/assets/ClubSticker-Co7DMxIG.js",
  "/assets/CommunityReadingModal-DuedFw2f.js",
  "/assets/CommunityReadingsCatalogView-D3OE6MWU.js",
  "/assets/CommunitySagaCard-CBjeYYgE.js",
  "/assets/CommunityView-Catchz0n.js",
  "/assets/CuratorModal-B5FQQo2Y.js",
  "/assets/DailyNewsPrefsModal-B6V6ajDr.js",
  "/assets/DailyNewsReaderModal-qk5ZVABZ.js",
  "/assets/DailyNewsTabView-BTdhG5DF.js",
  "/assets/DonationCelebrationOverlay-D5gSU2G2.js",
  "/assets/EpisodeMinigameModal-C_vax_xw.js",
  "/assets/ExploreCatalogView-CxCIW1u0.js",
  "/assets/HomeRitualView-DUfticOj.js",
  "/assets/LegalCenterModal-Bh4NQVdK.js",
  "/assets/ListenTogetherBar-Cvrris1s.js",
  "/assets/MobileTabBar-DNhWtkiy.js",
  "/assets/MySpaceView-BC5YkKrL.js",
  "/assets/NewsVisualExtractModal-BvL57NcM.js",
  "/assets/PublicProfileModal-CgnpVbQO.js",
  "/assets/ReadingClipShareModal-RSYlsPLY.js",
  "/assets/ReportUserModal-wcD8WNvZ.js",
  "/assets/RoomCreateModal-CYkrw9F4.js",
  "/assets/RoomInviteIncomingModal-LLHCx27K.js",
  "/assets/RoomInvitePickerModal-gWNtFE-p.js",
  "/assets/SafetyAgeGateModal-D9ehRhRt.js",
  "/assets/SagaModal-Dw1dsOV2.js",
  "/assets/ShareSheetModal-CZbbKHpg.js",
  "/assets/SupportDonateModal-KyeOO5l8.js",
  "/assets/VolumeReader-3rP85ExK.js",
  "/assets/WikiReferenceToast-CT9GCzX5.js",
  "/assets/ban-k6su5CKw.js",
  "/assets/bookmark-Bqg7Ndot.js",
  "/assets/circle-check-B21ztZuy.js",
  "/assets/circle-x-dvUH9CjA.js",
  "/assets/creationProgress-Da5fhmur.js",
  "/assets/de-4MKLFXE-.js",
  "/assets/de-CAVPbYV7.js",
  "/assets/earth-CvpK-RLB.js",
  "/assets/en-Dk2bO11q.js",
  "/assets/en-lzAcGFOU.js",
  "/assets/engagementCounts-d0bx_mle.js",
  "/assets/flag-CoiKr_Dr.js",
  "/assets/fr-5Pv1NjCK.js",
  "/assets/fr-BsaquduB.js",
  "/assets/gamepad-2-6JzBZJuU.js",
  "/assets/image-CdV0evF9.js",
  "/assets/inbox-D1EiFR_v.js",
  "/assets/index-DnRRlKr9.css",
  "/assets/index-DqBykeM2.js",
  "/assets/it-B9On8zJO.js",
  "/assets/it-CqPWBOVa.js",
  "/assets/landmark-B_BHoGmE.js",
  "/assets/mic-HcRAmRsw.js",
  "/assets/minigames-KsJ7E686.js",
  "/assets/mp4-muxer-Bk-bCrv7.js",
  "/assets/newspaper-G5sPCddA.js",
  "/assets/notebook-pen-C3jnsljn.js",
  "/assets/plus-B3cSnwMA.js",
  "/assets/pt-CIf0LnYz.js",
  "/assets/pt-Lfuxzo_F.js",
  "/assets/scale-DrR35iuJ.js",
  "/assets/shield-alert-0m0ig7Yo.js",
  "/assets/useAffiliateConfig-BwzsL1X9.js",
  "/assets/user-check-BvMWHLuG.js",
  "/assets/video-Ca2YE-jD.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => {
        const urls = [...PRECACHE_URLS, ...PRECACHE_ASSETS];
        return Promise.allSettled(
          urls.map((url) => {
            if (url.startsWith('/assets/')) {
              return fetchValidAssetWithBust(url, url).then((res) => {
                if (res) {
                  return cache.put(url, res);
                }
                return undefined;
              });
            }
            return fetch(new Request(url, { cache: 'reload' })).then((res) => {
              if (res && res.ok && res.type === 'basic') {
                return cache.put(url, res);
              }
              return undefined;
            });
          })
        );
      })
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
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data.type === 'GET_VERSION') {
    event.ports?.[0]?.postMessage({ version: BUILD_VERSION });
  }
});

async function fetchWithTimeout(request, timeoutMs) {
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    return await fetch(request, controller ? { signal: controller.signal } : undefined);
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId);
  }
}

function isValidAssetResponse(pathname, response) {
  if (!response || !response.ok || response.type !== 'basic') return false;
  const ct = (response.headers.get('content-type') || '').toLowerCase();
  if (pathname.endsWith('.css')) return ct.includes('text/css');
  if (pathname.endsWith('.js') || pathname.endsWith('.mjs')) return ct.includes('javascript');
  if (
    !pathname.endsWith('.html') &&
    pathname !== '/' &&
    ct.includes('text/html')
  ) {
    return false;
  }
  return true;
}

async function fetchValidAssetWithBust(url, pathname) {
  try {
    const res = await fetch(new Request(url, { cache: 'reload' }));
    if (isValidAssetResponse(pathname, res)) {
      return res;
    }
  } catch {
    // Retry once with a cache-busting query string
  }
  try {
    const bustedUrl = `${pathname}?swcb=${Date.now()}`;
    const retryRes = await fetch(new Request(bustedUrl, { cache: 'no-store' }));
    if (isValidAssetResponse(pathname, retryRes)) {
      return retryRes;
    }
  } catch {
    // Ignore retry failure
  }
  return null;
}

async function networkFirstShell(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetchWithTimeout(
      new Request(request.url, { cache: 'no-store', credentials: 'same-origin' }),
      5000
    );
    const ct = (response.headers.get('content-type') || '').toLowerCase();
    let canCacheShell = false;
    try {
      const reqUrl = new URL(request.url);
      canCacheShell =
        (reqUrl.pathname === '/' || reqUrl.pathname === '/index.html') &&
        !reqUrl.searchParams.has('ep') &&
        !reqUrl.searchParams.has('saga') &&
        !reqUrl.searchParams.has('reading');
    } catch {
      canCacheShell = false;
    }
    if (canCacheShell && response && response.ok && response.type === 'basic' && ct.includes('text/html')) {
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

function getFeedFreshness(payload) {
  const episodes = payload && Array.isArray(payload.episodes) ? payload.episodes : [];
  let maxPub = 0;
  for (const ep of episodes) {
    const ts = ep && Number.isFinite(ep.pubTimestamp) ? ep.pubTimestamp : 0;
    if (ts > maxPub) maxPub = ts;
  }
  return { maxPub, count: episodes.length };
}

async function shouldReplaceCachedFeed(cache, incomingResponse, forceRefresh) {
  if (forceRefresh) return true;
  try {
    const existing = await cache.match('/api/feed');
    if (!existing) return true;
    const [existingJson, incomingJson] = await Promise.all([
      existing.clone().json(),
      incomingResponse.clone().json(),
    ]);
    const prev = getFeedFreshness(existingJson);
    const next = getFeedFreshness(incomingJson);
    if (next.count === 0) return false;
    if (next.maxPub < prev.maxPub) return false;
    if (next.maxPub === prev.maxPub && next.count < prev.count) return false;
    return true;
  } catch {
    return true;
  }
}

async function networkFirstFeed(request) {
  const cache = await caches.open(FEED_CACHE);
  let forceRefresh = false;
  try {
    forceRefresh = new URL(request.url).searchParams.get('refresh') === '1';
  } catch {
    forceRefresh = false;
  }
  try {
    const response = await fetchWithTimeout(new Request(request, { cache: 'no-store' }), 8000);
    if (response && response.ok) {
      const okToStore = await shouldReplaceCachedFeed(cache, response, forceRefresh);
      if (okToStore) {
        await cache.put('/api/feed', response.clone());
        return response;
      }
      const cached = await cache.match('/api/feed');
      return cached || response;
    }
    const cached = await cache.match('/api/feed');
    if (cached) return cached;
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

async function cacheFirstAsset(request) {
  const cache = await caches.open(SHELL_CACHE);
  let pathname = '';
  try {
    pathname = new URL(request.url).pathname;
  } catch {
    pathname = '';
  }

  const cached = await cache.match(request);
  if (cached && isValidAssetResponse(pathname, cached)) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (isValidAssetResponse(pathname, response)) {
      await cache.put(request, response.clone());
      return response;
    }
    if (pathname.startsWith('/assets/')) {
      const busted = await fetchValidAssetWithBust(request.url, pathname);
      if (busted) {
        await cache.put(request, busted.clone());
        return busted;
      }
    }
  } catch {
    // Fall through to CSS safety net or 504
  }

  // CSS safety net: if a stale hashed stylesheet URL misses or returns HTML,
  // serve the current build's stylesheet so the app never renders unstyled.
  if (pathname.endsWith('.css')) {
    const currentCss = PRECACHE_ASSETS.find((asset) => asset.endsWith('.css'));
    if (currentCss) {
      const cachedCss = await cache.match(currentCss);
      if (cachedCss && isValidAssetResponse(currentCss, cachedCss)) {
        return cachedCss;
      }
      const freshCss = await fetchValidAssetWithBust(currentCss, currentCss);
      if (freshCss) {
        await cache.put(currentCss, freshCss.clone());
        return freshCss;
      }
    }
  }

  return new Response('', { status: 504 });
}

async function findCachedCoverBySourceUrl(cache, requestUrl) {
  try {
    const targetSrc = new URL(requestUrl).searchParams.get('url');
    if (!targetSrc) return null;
    const keys = await cache.keys();
    for (const key of keys) {
      try {
        if (new URL(key.url).searchParams.get('url') === targetSrc) {
          const match = await cache.match(key);
          if (match) return match;
        }
      } catch {
        // Skip malformed key
      }
    }
  } catch {
    // Ignore URL parsing errors
  }
  return null;
}

async function fetchCoverWithRetry(targetUrl, timeoutMs) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const response = await fetch(targetUrl, {
        mode: 'cors',
        credentials: 'omit',
        signal: controller ? controller.signal : undefined,
      });
      if (response && response.ok && response.type !== 'opaque') {
        return response;
      }
      const status = response ? response.status : 0;
      const retryable = status === 429 || status >= 500;
      if (!retryable || attempt === 1) {
        return response;
      }
    } catch {
      if (attempt === 1) return null;
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  return null;
}

async function cacheFirstCover(request) {
  const cache = await caches.open(COVER_CACHE);
  const cached = await cache.match(request.url);
  if (cached) return cached;

  const response = await fetchCoverWithRetry(request.url, 8500);
  // Only cache valid CORS WebP responses (~7-50 KB), never opaque blobs
  if (response && response.ok && response.type !== 'opaque') {
    await cache.put(request.url, response.clone());
    coverWriteCounter += 1;
    if (coverWriteCounter % 15 === 0) {
      const keys = await cache.keys();
      if (keys.length > MAX_CACHED_COVERS) {
        const overflow = keys.length - MAX_CACHED_COVERS;
        await Promise.all(keys.slice(0, overflow).map((k) => cache.delete(k)));
      }
    }
    return response;
  }

  const bySource = await findCachedCoverBySourceUrl(cache, request.url);
  if (bySource) return bySource;

  // For <img> UI loads, transparently fall back to the original HTTPS cover without caching opaque blobs.
  if (request.mode === 'no-cors') {
    try {
      const sourceUrl = new URL(request.url).searchParams.get('url') || '';
      if (/^https:\/\//i.test(sourceUrl)) {
        const fallbackCtrl = typeof AbortController === 'function' ? new AbortController() : null;
        const fallbackTimer = fallbackCtrl ? setTimeout(() => fallbackCtrl.abort(), 8000) : null;
        try {
          const fallbackRes = await fetch(sourceUrl, {
            mode: 'no-cors',
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            signal: fallbackCtrl ? fallbackCtrl.signal : undefined,
          });
          if (fallbackRes) return fallbackRes;
        } finally {
          if (fallbackTimer !== null) clearTimeout(fallbackTimer);
        }
      }
    } catch {
      // Fall through to 504
    }
  }

  return new Response('', { status: response ? response.status : 504 });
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

  // Persist resized WebP covers from wsrv.nl locally on device (zero reload across tabs/sessions)
  if (url.origin === 'https://wsrv.nl') {
    event.respondWith(cacheFirstCover(request));
    return;
  }

  // Persist external community cover thumbnails (stale-while-revalidate) for instant repeat views
  if (url.protocol === 'https:' && EXTERNAL_COVER_HOST_RE.test(url.hostname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(COVER_CACHE);
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then(async (res) => {
            if (res && res.ok && res.type !== 'opaque') {
              await cache.put(request, res.clone());
              coverWriteCounter += 1;
              if (coverWriteCounter % 15 === 0) {
                const keys = await cache.keys();
                if (keys.length > MAX_CACHED_COVERS) {
                  const overflow = keys.length - MAX_CACHED_COVERS;
                  await Promise.all(keys.slice(0, overflow).map((k) => cache.delete(k)));
                }
              }
            }
            return res;
          })
          .catch(() => null);
        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        const net = await networkPromise;
        return net || new Response('', { status: 504 });
      })()
    );
    return;
  }

  // Immutable Google Fonts binaries: Cache-First so text never flickers on repeat visits
  if (url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(FONT_CACHE);
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.ok || response.type === 'opaque')) {
            await cache.put(request, response.clone());
          }
          return response;
        } catch {
          return new Response('', { status: 504 });
        }
      })()
    );
    return;
  }

  // Google Fonts stylesheet: Stale-While-Revalidate to avoid FOUT on startup
  if (url.origin === 'https://fonts.googleapis.com') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(FONT_CACHE);
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              void cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => null);
        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        return (await networkPromise) || new Response('', { status: 504 });
      })()
    );
    return;
  }

  // Never intercept other cross-origin requests (audio CDN streams, fallback covers) —
  // letting the browser handle them directly avoids SW IPC & Cache Storage overhead.
  if (url.origin !== self.location.origin) return;

  const { pathname } = url;
  if (
    pathname === '/sw.js' ||
    pathname.startsWith('/api/auth/') ||
    pathname.startsWith('/api/account/') ||
    pathname.startsWith('/api/social/') ||
    pathname.startsWith('/api/push/') ||
    pathname === '/api/stream' ||
    pathname === '/api/health'
  ) {
    return;
  }

  // Navigation requests (SPA shell)
  if (request.mode === 'navigate') {
    event.respondWith(networkFirstShell(request));
    return;
  }

  // Live catalog feed (always network-first with no-store; falls back offline)
  if (pathname === '/api/feed') {
    event.respondWith(networkFirstFeed(request));
    return;
  }

  // Local offline Bible JSON books (pure Cache-First, immutable public-domain RV1909)
  if (pathname.startsWith('/bible/')) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(BIBLE_CACHE);
        const cached = await cache.match(request);
        if (cached && cached.ok) {
          const ct = (cached.headers.get('content-type') || '').toLowerCase();
          if (ct.includes('json')) return cached;
        }
        try {
          const res = await fetch(request);
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res.ok && res.type === 'basic' && ct.includes('json')) {
            await cache.put(request, res.clone());
            return res;
          }
          return res;
        } catch {
          return cached || new Response(JSON.stringify({ error: 'Offline' }), {
            status: 503,
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
          });
        }
      })()
    );
    return;
  }

  // Local offline Spanish dictionary JSON shards (pure Cache-First, immutable Wikcionario CC BY-SA 4.0)
  if (pathname.startsWith('/dict/')) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(DICT_CACHE);
        const cached = await cache.match(request);
        if (cached && cached.ok) {
          const ct = (cached.headers.get('content-type') || '').toLowerCase();
          if (ct.includes('json')) return cached;
        }
        try {
          const res = await fetch(request);
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res.ok && res.type === 'basic' && ct.includes('json')) {
            await cache.put(request, res.clone());
            return res;
          }
          return res;
        } catch {
          return cached || new Response(JSON.stringify({ error: 'Offline' }), {
            status: 503,
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
          });
        }
      })()
    );
    return;
  }

  // Hashed Vite assets (pure Cache-First, zero background refetch)
  if (pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirstAsset(request));
    return;
  }

  // Manifest MUST be Network-First so Android Chrome immediately picks up new icons & metadata
  if (pathname === '/manifest.webmanifest') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        try {
          const response = await fetchWithTimeout(new Request(request, { cache: 'no-store' }), 5000);
          if (response && response.ok && response.type === 'basic') {
            await cache.put('/manifest.webmanifest', response.clone());
          }
          return response;
        } catch {
          return (
            (await cache.match(request)) ||
            (await cache.match('/manifest.webmanifest')) ||
            (await cache.match('/manifest.webmanifest?v=5')) ||
            new Response('', { status: 504 })
          );
        }
      })()
    );
    return;
  }

  // Same-origin boot script, audio bumpers, icons, SVGs
  if (
    pathname === '/theme-init.js' ||
    pathname.startsWith('/audio/') ||
    /\.(?:svg|png|ico|webp|woff2?)$/i.test(pathname)
  ) {
    event.respondWith(cacheFirstAsset(request));
  }
});

function getLocalTimeGreeting(hour) {
  const safeHour = ((Math.floor(Number.isFinite(hour) ? hour : 0) % 24) + 24) % 24;
  if (safeHour >= 5 && safeHour <= 11) return '☀️ ¡Buenos días!';
  if (safeHour >= 12 && safeHour <= 18) return '🌤️ ¡Buenas tardes!';
  return '🌙 ¡Buenas noches!';
}

function prependLocalGreeting(title, date = new Date()) {
  const clean = typeof title === 'string' ? title.trim() : '';
  const greeting = getLocalTimeGreeting(date.getHours());
  if (!clean) return greeting;
  if (/(buenos\s+d[ií]as|buenas\s+tardes|buenas\s+noches)/i.test(clean)) {
    return clean;
  }
  return `${greeting} · ${clean}`;
}

// Background Web Push notifications (works even when the installed PWA is closed)
self.addEventListener('push', (event) => {
  let payload = {
    title: '¡Nuevo audio disponible!',
    body: 'Abre EnResumido para escucharlo.',
    url: '/',
    episodeId: '',
    tag: 'er-new-audio',
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === 'object') {
        if (typeof parsed.title === 'string' && parsed.title.trim()) {
          payload.title = parsed.title.trim();
        }
        if (typeof parsed.body === 'string' && parsed.body.trim()) {
          payload.body = parsed.body.trim();
        }
        if (typeof parsed.url === 'string' && parsed.url.startsWith('/')) {
          payload.url = parsed.url;
        }
        if (typeof parsed.episodeId === 'string') {
          payload.episodeId = parsed.episodeId;
        }
        if (typeof parsed.tag === 'string' && parsed.tag.trim()) {
          payload.tag = parsed.tag.trim();
        }
      }
    } catch {
      try {
        const text = event.data.text();
        if (text) payload.body = text.slice(0, 180);
      } catch {
        // Keep defaults
      }
    }
  }

  const isRoomInvite =
    (typeof payload.url === 'string' && payload.url.includes('room=')) ||
    (typeof payload.tag === 'string' && payload.tag.startsWith('er-room-'));

  const isNewEpisodePush =
    typeof payload.tag === 'string' && payload.tag.startsWith('er-new-');

  const refreshAndNotifyClients = async () => {
    const isReadingPush =
      typeof payload.url === 'string' && payload.url.includes('reading=');
    if (isNewEpisodePush) {
      try {
        const res = await fetch(new Request('/api/feed?refresh=1', { cache: 'no-store' }));
        if (res && res.ok) {
          const cache = await caches.open(FEED_CACHE);
          await cache.put('/api/feed', res.clone());
        }
      } catch {
        // Ignore transient network errors during background push
      }
    }
    try {
      const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of allClients) {
        client.postMessage(
          isRoomInvite
            ? {
                type: 'ROOM_INVITE_PUSH',
                episodeId: payload.episodeId,
                url: payload.url,
                tag: payload.tag,
              }
            : {
                type: 'NEW_AUDIO_PUSH',
                episodeId: payload.episodeId,
                url: payload.url,
                tag: payload.tag,
                isReading: isReadingPush,
              }
        );
      }
    } catch {
      // Ignore client messaging errors
    }
  };

  const updateBadge = async () => {
    try {
      if (self.navigator && typeof self.navigator.setAppBadge === 'function') {
        await self.navigator.setAppBadge(1);
      }
    } catch {
      // Ignore Badging API restrictions
    }
  };

  const localizedTitle = prependLocalGreeting(payload.title);

  event.waitUntil(
    Promise.all([
      self.registration.showNotification(localizedTitle, {
        body: payload.body,
        icon: '/icon-192-v5.png',
        badge: '/icon-192-v5.png',
        tag: payload.tag,
        renotify: true,
        data: { url: payload.url, episodeId: payload.episodeId, tag: payload.tag },
      }),
      refreshAndNotifyClients(),
      updateBadge(),
    ])
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (self.navigator && typeof self.navigator.clearAppBadge === 'function') {
    void self.navigator.clearAppBadge().catch(() => undefined);
  }
  const data = event.notification.data || {};
  const targetUrl =
    typeof data.url === 'string' && data.url.startsWith('/') ? data.url : '/';
  const episodeId = typeof data.episodeId === 'string' ? data.episodeId : '';
  const tag = typeof data.tag === 'string' ? data.tag : '';

  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const sameOriginClients = allClients.filter((client) =>
        client.url.startsWith(self.location.origin) && 'focus' in client
      );
      const targetClient =
        sameOriginClients.find((client) => client.focused) ||
        sameOriginClients.find((client) => client.visibilityState === 'visible') ||
        sameOriginClients[0];
      if (targetClient) {
        await targetClient.focus();
        targetClient.postMessage({
          type: 'OPEN_EPISODE',
          episodeId,
          url: targetUrl,
          tag,
        });
        return;
      }
      if (self.clients.openWindow) {
        await self.clients.openWindow(targetUrl);
      }
    })()
  );
});
