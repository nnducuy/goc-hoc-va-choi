// Mở được khi mất mạng. Có mạng thì luôn lấy bản mới trước.
const C = 'goc-hoc-28', FILES = ['./index.html', 'style.css', 'config.js', 'data.js', 'lessons.js', 'nguphap.js', 'anhdl.js', 'lop7.js', 'lop6.js', 'lopthem.js', 'sach.js', 'art.js', 'store.js', 'games.js', 'vui.js', 'tro.js', 'bai.js', 'yoga.js', 'app.js', 'ketnoi.js', 'noi.js', 'on.js', 'lon.js', 'anh.js', 'mondl.js', 'songkhoe.js', 'anhob.js', 'dieuhuong.js', 'ongba.js', 'nha.js', 'moi.json', 'manifest.webmanifest', 'logo-180.png', 'logo-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), own = u.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (!own && !font)) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
// Thông báo: máy gửi đã mã hóa nội dung, trình duyệt giải mã rồi đưa vào đây
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(Promise.all([self.registration.showNotification(d.t || 'Góc nhà mình', { body: d.b || 'Nhà mình có tin mới', ...(d.g ? { tag: d.g } : {}), icon: 'logo-192.png', data: d.go || 'chat' }), self.navigator.setAppBadge ? self.navigator.setAppBadge().catch(() => {}) : 0]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const di = e.notification.data || 'chat';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async L => { if (!L.length) return clients.openWindow('./index.html?di=' + di); await L[0].focus().catch(() => {}); L[0].postMessage({ di }); }));
});
