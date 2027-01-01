// Работа без интернета: страницы сначала из сети, при её отсутствии из памяти телефона
const CACHE = 'gd-36';
const FILES = ['/', '/kolada.html', '/starina.html', '/folklor.html', '/prazdniki.html', '/slova.html', '/frazy.html', '/dni.html',
  '/slovar.html', '/kalendar.html', '/viktorina.html', '/kuhnya.html', '/svadba.html', '/dom.html', '/horu.html', '/primety.html', '/molitvy.html', '/istoriya.html', '/versii.html', '/dokumenty.html', '/kogda-yazyk.html', '/nahodki.html', '/lyudi.html', '/familii.html', '/sela.html', '/karta-syol.html', '/gagauzskie-syola.html', '/pesni.html', '/chitaem.html', '/kartochki.html',
  '/data.js', '/home.js', '/slovar.js', '/kalendar.js', '/viktorina.js', '/prosmotr.js', '/familii.js', '/sela.js', '/foto.js',
  '/style.css', '/dok.css', '/app.js', '/manifest.webmanifest', '/flag.webp', '/calendar.webp', '/wolf-192.png', '/wolf-tab.png',
  '/foto/glav-novoe.webp', '/foto/glav-yazyk.webp', '/foto/glav-tradicii.webp', '/foto/glav-sela.webp', '/foto/glav-igry.webp',
  '/legenda-1902.webp', '/hederlez-1902.webp', '/moshkov-1902.webp'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gd-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

const save = (key, res) => {
  if (res.ok) { const copy = res.clone(); return caches.open(CACHE).then(c => c.put(key, copy)); }
};
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const own = url.origin === location.origin;
  if (!own && !FONTS.includes(url.hostname)) return; // рекламу и чужие сайты не трогаем
  if (own && url.pathname.startsWith('/arhiv')) return; // архив большой, в памяти телефона не держим
  const key = !own ? req.url : url.pathname === '/index.html' ? '/' : url.pathname;
  const net = fetch(req);
  e.waitUntil(net.then(r => save(key, r)).catch(() => {}));
  if (!own) { // шрифты: сразу из памяти
    e.respondWith(caches.match(key).then(hit => hit || net));
    return;
  }
  // своё: сеть, но при медленной связи не дольше 4 секунд
  e.respondWith((async () => {
    const hit = await caches.match(key);
    if (!hit) return net.catch(async err => req.mode === 'navigate' ? (await caches.match('/')) || Promise.reject(err) : Promise.reject(err));
    return Promise.race([net.then(r => r.ok ? r : hit).catch(() => hit), new Promise(r => setTimeout(r, 4000, hit))]);
  })());
});
