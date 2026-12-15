/* 내멋대로78 배드민턴 게임보드 — 오프라인 실행용 서비스 워커 (v49)
   ------------------------------------------------------------------
   v49에서 바뀐 점
   · 🔄 대타 투입 버튼을 위쪽 상단 바에 꺼냈습니다 — [🤖 자동매칭] 옆에서 한 번에 대타 창이 열립니다.
     (⋯ 설정 메뉴에 있던 [🔄 대타 처리]는 상단 버튼으로 옮겨 중복을 없앴고, 선수 카드 ⋯ 메뉴의 [🔄 대타 처리]는 그대로입니다.)
   · 지각·조퇴·휴식한 사람이 한눈에 보이게 진하게 바꿨습니다.
     · 휴식·퇴장 서랍: 이름 14px 굵은 검정(진한 색), 휴식은 주황·퇴장은 빨강 테두리 카드, [복귀] 버튼도 크게. 헤더 숫자 배지도 진한 색 바탕.
     · 대기 명단 카드의 [빡겜] 배지: 12.5px 굵게 + 진한 주황 바탕에 흰 글씨.
   · 대타 창 안 글씨를 키우고 빡겜 후보를 한눈에 보이게 했습니다.
     · [오늘 처리] 줄 — 오늘 대타 몇 회(누가 몇 회)·휴식 몇 명·퇴장 몇 명을 진한 칩으로.
     · [🔥 빡겜 대타 후보 N명] — 지금 기용 가능한 빡겜 신청자 전체를 이름 17px 굵게 + 오늘 대타 횟수와 함께 칩으로.
     · 대상 선수·경기별 대타 바꾸기 드롭다운과 "대상 → 대타" 이름, 요약 글씨를 15~18px 굵게 키웠습니다.
   · 1280px 안팎 태블릿 가로에서 상단 바 버튼 9개가 두 줄로 넘어가지 않게 여백·글씨를 조금 줄였습니다.
   ------------------------------------------------------------------


const VERSION = 'v49';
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
