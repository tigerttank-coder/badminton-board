/* 내멋대로78 배드민턴 게임보드 — 오프라인 실행용 서비스 워커 (v31)
   ------------------------------------------------------------------
   v31에서 바뀐 점
   · index.html · status.html · survey.html 은 **항상 네트워크에서 새로** 받습니다
     (fetch(req, {cache:'no-store'}) — 브라우저 HTTP 캐시도 건너뜀).
     받아오면 캐시를 최신본으로 갈아 끼우고, 실패(오프라인)일 때만 캐시본을 씁니다.
     → 카카오톡 인앱 브라우저·홈 화면 앱이 예전 화면(SYNC_URL이 비어 있던 v28~v29)을
       계속 보여 주던 문제를 막습니다.
   · 설치는 곧바로( skipWaiting ), 활성화 때 예전 이름의 캐시는 전부 삭제,
     열려 있는 화면도 바로 새 워커가 맡습니다( clients.claim ).
   · ?v=31 같은 주소 뒤 붙임은 캐시 열쇠에서 떼어 내(쿼리 없는 주소로 저장) 오프라인
     폴백이 어긋나지 않습니다.
   · 다른 사이트(구글 시트·Apps Script) 요청은 손대지 않고 그대로 통과시킵니다.
*/
const VERSION = 'v31';
const CACHE = 'badminton-board-' + VERSION;

const PAGES = ['./index.html', './status.html', './survey.html'];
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

/* 주소에서 쿼리·해시를 떼어 낸 캐시 열쇠 */
function canon(href) {
  try {
    const u = new URL(href, self.location.href);
    return u.origin + u.pathname;
  } catch (e) { return href; }
}

/* 화면(HTML) 요청인지 — 홈 화면에 추가한 앱의 시작 주소('./')도 포함 */
function isPage(url) {
  const p = url.pathname;
  return p.endsWith('/') || p.endsWith('/index.html') || p.endsWith('/status.html') ||
         p.endsWith('/status') || p.endsWith('/survey.html') || p.endsWith('/survey');
}

/* 응답을 캐시에 넣을 수 있는지 */
function cacheable(res) {
  return !!res && res.status === 200 && (res.type === 'basic' || res.type === 'default');
}

/* ------------------------------ install ------------------------------ */
self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    const c = await caches.open(CACHE);
    /* 한 개가 실패해도 나머지는 담도록 하나씩 받습니다. 받을 때도 캐시를 건너뜁니다. */
    await Promise.all(ASSETS.map(async function (u) {
      try {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (cacheable(res)) await c.put(canon(u), res.clone());
      } catch (err) { /* 오프라인이면 다음 방문 때 채워집니다 */ }
    }));
    await self.skipWaiting();
  })());
});

/* ------------------------------ activate ------------------------------ */
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k !== CACHE; })
                          .map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
    /* 열려 있는 화면이 있으면 새 워커가 맡았다고 알려 줍니다 */
    const list = await self.clients.matchAll({ type: 'window' });
    list.forEach(function (cl) { try { cl.postMessage({ type: 'sw-activated', version: VERSION }); } catch (err) {} });
  })());
});

/* ------------------------------ fetch ------------------------------ */
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;   // 외부(구글 시트·Apps Script)는 그대로

  const key = canon(url.href);

  /* 1) 화면(HTML) — 네트워크 먼저, 실패할 때만 캐시 */
  if (isPage(url) || req.mode === 'navigate') {
    e.respondWith((async function () {
      try {
        const res = await fetch(req, { cache: 'no-store' });
        if (cacheable(res)) {
          const copy = res.clone();
          caches.open(CACHE).then(function (c) {
            c.put(key, copy).catch(function () {});
          }).catch(function () {});
        }
        return res;
      } catch (err) {
        let hit = await caches.match(key);
        if (!hit) hit = await caches.match(req);
        if (hit) return hit;
        const p = url.pathname;
        if (p.endsWith('/status.html') || p.endsWith('/status')) hit = await caches.match(canon('./status.html'));
        if (!hit) hit = await caches.match(canon('./index.html'));
        if (hit) return hit;
        return new Response(
          '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
          '<body style="font-family:system-ui;padding:28px 20px;line-height:1.7;color:#0d1a2b">' +
          '<b>오프라인이라 화면을 열지 못했어요.</b><br>와이파이(또는 데이터)를 켠 뒤 새로고침해 주세요.</body>',
          { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }
    })());
    return;
  }

  /* 2) 아이콘·매니페스트 같은 고정 파일 — 캐시 먼저(빠름), 뒤에서 최신본으로 갱신 */
  e.respondWith((async function () {
    const hit = await caches.match(key);
    const net = fetch(req, { cache: 'no-store' }).then(function (res) {
      if (cacheable(res)) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(key, copy).catch(function () {}); }).catch(function () {});
      }
      return res;
    }).catch(function () { return null; });
    if (hit) { net.catch(function () {}); return hit; }
    const res = await net;
    if (res) return res;
    return new Response('', { status: 504 });
  })());
});

/* 새 워커로 바뀌면 화면에 알림(선택) */
self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'skip-waiting') self.skipWaiting();
});
