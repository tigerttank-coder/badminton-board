/* 배드민턴 게임보드 — 오프라인 실행용 서비스 워커
   - 같은 사이트(깃허브 페이지) 파일만 캐시합니다. 구글 시트 같은 외부 요청은 건드리지 않습니다.
   - 항상 네트워크를 먼저 시도하고, 안 되면(체육관 와이파이 끊김) 캐시로 엽니다.
   - 회원 폰 현황(status.html)은 늘 새 화면을 받고, 오프라인일 때만 최근 화면을 씁니다.
*/
const CACHE = 'badminton-board-v29';
const ASSETS = [
  './',
  './index.html',
  './status.html',
  './survey.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
      .catch(function () {})
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;   // 외부(구글 시트·Apps Script)는 그대로 통과

  const isStatus = url.pathname.endsWith('/status.html') || url.pathname.endsWith('/status');

  e.respondWith(
    fetch(req).then(function (res) {
      const copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (isStatus) return caches.match('./status.html');
        return caches.match('./index.html');
      });
    })
  );
});
