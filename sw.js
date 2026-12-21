// Guarda o app no aparelho: abre na hora e funciona sem internet.
// A cada versão nova este nome muda; o celular baixa tudo de novo em segundo plano e troca sozinho.
const CACHE = 'compras-da-casa-v7';
const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
const ARQUIVOS = ['./', 'index.html', 'styles.css', 'app.js', 'config.js', 'backend-firebase.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  SDK + 'firebase-app.js', SDK + 'firebase-auth.js', SDK + 'firebase-firestore.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const doApp = url.origin === location.origin;
  const doFirebaseSdk = url.href.startsWith(SDK);
  if (!doApp && !doFirebaseSdk) return; // dados da lista: quem cuida é o próprio Firebase
  e.respondWith(
    caches.match(req, { ignoreSearch: doApp }).then((guardado) => guardado || fetch(req).then((r) => {
      if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      return r;
    }))
  );
});
