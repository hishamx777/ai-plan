// Service worker: بيخزّن ملفات الابليكيشن عشان يفتح من غير نت.
// لما تعدّل أي ملف، غيّر رقم VERSION عشان الموبايل ينزّل النسخة الجديدة.
const VERSION = 'v2';
const CACHE = `ai-plan-${VERSION}`;
const FILES = [
  './', './index.html', './styles.css', './app.js', './recall-data.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
  ...[400, 500, 600, 700].flatMap(w => [`./fonts/plex-arabic-${w}.woff2`, `./fonts/plex-latin-${w}.woff2`])
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ai-plan-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// الصفحة نفسها: من النت الأول (عشان التحديثات توصل)، ولو مفيش نت من الكاش.
// باقي الملفات: من الكاش الأول (أسرع).
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
