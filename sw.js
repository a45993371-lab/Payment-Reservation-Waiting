// 결재 대기 - 알림 서비스 워커
// 1) 화면이 켜져 있을 때 페이지가 띄우는 알림, 2) 화면이 꺼져 있을 때 발송 서버가 보내는 푸시 알림을 처리합니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { const j = e.data ? e.data.json() : {}; d = j.data || (j.notification) || j; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || '결재 대기';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    tag: 'gj-push-' + Date.now(),
    requireInteraction: true,
    vibrate: [400, 150, 400, 150, 400],
    data: { url: './#mine' },
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./#mine');
  })());
});
