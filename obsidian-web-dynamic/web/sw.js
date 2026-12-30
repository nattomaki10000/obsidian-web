/* obsidian-web (server edition) service worker. The vault lives on the server, so nothing is cached:
 * it only shows a message instead of the browser error page when the server cannot be reached. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>obsidian-web</title>' +
    '<p style="font-family:system-ui;padding:24px">サーバーに接続できません。<br><a href="">再読み込み</a></p>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
