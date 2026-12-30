/* Puntos a revisar · Autora: Lic. Mayra J. Gonske
Guarda la app para abrirla sin señal. No guarda las imágenes del mapa,
porque las condiciones de OpenStreetMap no permiten usarlas sin conexión,
ni el tráfico con la base: de eso se ocupa Firebase. */
const CACHE = 'puntos-revisar-v2';
const V = '13.5.1';
const BASE = ['./', 'index.html', 'firebase-config.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
'https://www.gstatic.com/firebasejs/' + V + '/firebase-app.js',
'https://www.gstatic.com/firebasejs/' + V + '/firebase-auth.js',
'https://www.gstatic.com/firebasejs/' + V + '/firebase-firestore.js'];
const NO = ['tile.openstreetmap.org', 'server.arcgisonline.com', 'googleapis.com', 'firebaseapp.com'];

self.addEventListener('install', e => {
e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
const u = new URL(e.request.url);
if (e.request.method !== 'GET' || NO.some(h => u.hostname.endsWith(h))) return;
e.respondWith(
fetch(e.request).then(r => {
if (r && (r.ok || r.type === 'opaque')) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
return r;
}).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
);
});
