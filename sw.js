// sw.js: cho phép cài bộ đàm thành ứng dụng và mở lại giao diện khi mất mạng
const CACHE = 'bodam-v8';
const BASE = self.registration.scope;   // ví dụ https://ten.github.io/bo-dam/
const SHELL = ['', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'gioi-thieu.html'];
const PEERJS = 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  for (const p of SHELL) { try { await c.add(new URL(p, BASE).href); } catch (err) {} }
  try { await c.put(PEERJS, await fetch(PEERJS, {mode: 'no-cors'})); } catch (err) {}   // lưu sẵn thư viện PeerJS
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const home = new URL('index.html', BASE).href;
    if (req.mode === 'navigate') {   // mở trang: lấy bản mới nếu có mạng, không có thì dùng bản đã lưu
      try { const res = await fetch(req); if (res.ok) await c.put(home, res.clone()); return res; }
      catch (err) { return (await c.match(home)) || Response.error(); }
    }
    if (req.url.endsWith('.geojson')) return fetch(req);   // ranh giới: lấy từ mạng, trình duyệt tự kiểm tra ETag nên không tải lại nếu không đổi
    const hit = await c.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') await c.put(req, res.clone());
      return res;
    } catch (err) { return Response.error(); }
  })());
});
