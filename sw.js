// Plume : garde l'app disponible hors ligne et récupère les mises à jour dès que le réseau revient.
const V = 'plume-v7';
const SHELL = ['./', 'index.html', 'app.js', 'boot.js', 'land.js', 'firebase-config.js', 'login.css', 'manifest.webmanifest', 'nuit.jpg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Firebase (connexion, données) : jamais en cache ici, Firestore gère son propre hors ligne.
  if (/googleapis\.com|firebaseapp\.com|identitytoolkit|securetoken/.test(u.host)) return;
  const sameOrigin = u.origin === location.origin;
  if (sameOrigin || /gstatic\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)) {
    // Réseau d'abord pour avoir la dernière version, cache si hors ligne.
    e.respondWith(fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
  }
});

// Toucher une notification ouvre Plume (ou la ramène devant).
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});

// Rappel envoyé par le service Plume, même quand l'app est fermée.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => cs.forEach(c => c.postMessage({ type: 'plume-push', title: d.title, body: d.body }))).catch(() => {}).then(() => self.registration.showNotification(d.title || 'Plume', {
    body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag, lang: 'fr', silent: false, vibrate: [120, 60, 120],
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: './' }
  })));
});
