/* 내멋대로78 배드민턴 게임보드 — 오프라인 실행용 서비스 워커 (v39)
   ------------------------------------------------------------------
   v39에서 바뀐 점
   · 자동 대진표를 '라운드 설계'로 새로 짰습니다 — 라운드마다 그 풀의 모든 선수가 한 경기씩 뛰고,
     파트너는 라운드마다 새로 정합니다(파트너 중복 0쌍). 라운드끼리는 한 타임을 띄워 연속 출전 0건.
   · 라운드 안에서 누구를 누구와 붙일지 전체 이력(상대 재회·같은 4인)을 보며 고릅니다 —
     상대는 두 번째부터 큰 벌점, 세 번째부터는 사실상 금지. 같은 4명이 계속 돌려치는 일을 없앴습니다.
     (20명·2코트·5게임 기준 상대 최다 5~6회 → 3~4회, 같은 4인 반복 3회 → 없음, 같은 4인 최대 1회)
   · 코트가 비는 타임이 조금 생기지만, 그만큼 같은 사람끼리 계속 붙는 일이 줄어듭니다.
   · 테스트 인원에 성별 구성(남·여 혼합 6:4 / 남자만 / 여자만)을 골라 넣을 수 있습니다.
   ------------------------------------------------------------------
   v39에서 바뀐 점
   · 자동 대진표를 '라운드 설계'로 새로 짰습니다 — 라운드마다 그 풀의 모든 선수가 한 경기씩 뛰고,
     파트너는 라운드마다 새로 정합니다(파트너 중복 0쌍). 라운드끼리는 한 타임을 띄워 연속 출전 0건.
   · 라운드 안에서 누구를 누구와 붙일지 전체 이력(상대 재회·같은 4인)을 보며 고릅니다 —
     상대는 두 번째부터 큰 벌점, 세 번째부터는 사실상 금지. 같은 4명이 계속 돌려치는 일을 없앴습니다.
     (20명·2코트·5게임 기준 상대 최다 5~6회 → 3~4회, 같은 4인 반복 3회 → 없음, 같은 4인 최대 1회)
   · 코트가 비는 타임이 조금 생기지만, 그만큼 같은 사람끼리 계속 붙는 일이 줄어듭니다.
   · 테스트 인원에 성별 구성(남·여 혼합 6:4 / 남자만 / 여자만)을 골라 넣을 수 있습니다.
   ------------------------------------------------------------------
   v39에서 바뀐 점
   · 자동 대진표를 '라운드 설계'로 새로 짰습니다 — 라운드마다 그 풀의 모든 선수가 한 경기씩 뛰고,
     파트너는 라운드마다 새로 정합니다(파트너 중복 0쌍). 라운드끼리는 한 타임을 띄워 연속 출전 0건.
   · 라운드 안에서 누구를 누구와 붙일지 전체 이력(상대 재회·같은 4인)을 보며 고릅니다 —
     상대는 두 번째부터 큰 벌점, 세 번째부터는 사실상 금지. 같은 4명이 계속 돌려치는 일을 없앴습니다.
     (20명·2코트·5게임 기준 상대 최다 5~6회 → 3~4회, 같은 4인 반복 3회 → 없음, 같은 4인 최대 1회)
   · 코트가 비는 타임이 조금 생기지만, 그만큼 같은 사람끼리 계속 붙는 일이 줄어듭니다.
   · 테스트 인원에 성별 구성(남·여 혼합 6:4 / 남자만 / 여자만)을 골라 넣을 수 있습니다.
   ------------------------------------------------------------------
   v39에서 바뀐 점
   · 자동 대진표를 '라운드 설계'로 새로 짰습니다 — 라운드마다 그 풀의 모든 선수가 한 경기씩 뛰고,
     파트너는 라운드마다 새로 정합니다(파트너 중복 0쌍). 라운드끼리는 한 타임을 띄워 연속 출전 0건.
   · 라운드 안에서 누구를 누구와 붙일지 전체 이력(상대 재회·같은 4인)을 보며 고릅니다 —
     상대는 두 번째부터 큰 벌점, 세 번째부터는 사실상 금지. 같은 4명이 계속 돌려치는 일을 없앴습니다.
     (20명·2코트·5게임 기준 상대 최다 5~6회 → 3~4회, 같은 4인 반복 3회 → 없음, 같은 4인 최대 1회)
   · 코트가 비는 타임이 조금 생기지만, 그만큼 같은 사람끼리 계속 붙는 일이 줄어듭니다.
   · 테스트 인원에 성별 구성(남·여 혼합 6:4 / 남자만 / 여자만)을 골라 넣을 수 있습니다.
   ------------------------------------------------------------------
   v38에서 바뀐 점
   · 자동 대진표 매칭을 새로 짰습니다 — ① 타임마다 뛸 사람을 먼저 정해(연속 출전 0 보장) ② 그 사람들로
     4명 경기를 짤 때 파트너와 상대를 함께 고르고 ③ 다 짠 뒤 선수를 서로 바꿔 가며 상대 중복을 한 번 더 줄입니다.
   · 같은 파트너가 두 번 나오지 않게(파트너 중복 0쌍), 같은 상대를 다시 만나는 비율을 크게 낮췄습니다(4코트 40명 기준 24% → 6%).
   · 인원에 비해 코트가 많아 연속 출전을 피할 수 없을 때만 예외로 채우고, 대진표 창에 그 이유를 적습니다.
   ------------------------------------------------------------------
   v37에서 바뀐 점
   · 대진표 공지용 PNG를 엑셀 시트형 타임테이블로 — 칸 전체를 채우는 배경과 얇은 격자선,
     셀 안 이름은 가로·세로 정중앙(위아래 같은 여백). 상단에 진한 네이비 머리띠(제목·요약·남복·여복 범례)
   · 6코트에서도 이름이 격자선에 닿지 않도록 이미지 폭을 코트 수에 맞춰 확대(4코트 1240px · 6코트 1712px)
   · 대진표 창의 표도 같은 엑셀 시트형(칸 채움 + 격자선 + 정중앙)
   ------------------------------------------------------------------
   v37에서 바뀐 점
   · 대진표 공지용 PNG를 엑셀 시트형 타임테이블로 — 칸 전체를 채우는 배경과 얇은 격자선,
     셀 안 이름은 가로·세로 정중앙(위아래 같은 여백). 상단에 진한 네이비 머리띠(제목·요약·남복·여복 범례)
   · 6코트에서도 이름이 격자선에 닿지 않도록 이미지 폭을 코트 수에 맞춰 확대(4코트 1240px · 6코트 1712px)
   · 대진표 창의 표도 같은 엑셀 시트형(칸 채움 + 격자선 + 정중앙)
   ------------------------------------------------------------------
   v35에서 바뀐 점
   · 자동 매칭 박스(실력별·혼복·상·하위)를 위쪽 [🤖 자동매칭] 버튼으로 여닫습니다.
     · 기본은 접힘 — 자동 매칭을 쓰지 않을 때 대기열(대기자) 공간을 넓게 씁니다.
     · 누르면 수동 매칭 박스 바로 아래, 대기열 위에 펼쳐지고 다시 누르면 접힙니다.
     · 펼침 여부는 이 기기에만 저장(badminton.autoPanel.v1)되고, ⋯ 설정의
       '자동 매칭 패널 표시' 스위치와 함께 움직입니다.
   · v34의 기기 간 자동 최신 동기화·이어받기는 그대로입니다.
*/
const VERSION = 'v39';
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
