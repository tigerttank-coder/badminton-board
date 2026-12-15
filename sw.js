/* 내멋대로78 배드민턴 게임보드 — 오프라인 실행용 서비스 워커 (v47)
   ------------------------------------------------------------------
   v47에서 바뀐 점
   · 💠 대기열 카드(대기열·자동 운영 3열)의 모양과 글씨 크기를 시그널 보드와 똑같이 맞췄습니다.
     선수 이름은 카드 가운데 정렬, 기본 16px · 3열 넓게 18px, VS 는 이름 글씨에 비례(.52em)해 같이 커집니다.
     (카드에 잘리지 않으면 fitQueueNames 가 폰 22px·3열 26px까지 더 키웁니다.)
   · 카드 안 여백·간격(gap 8px · padding 6px 7px 6px 6px)과 자동 모드(자동 투입·자동 운영) 카드의
     빈 열·행 간격 없애기도 두 보드가 같습니다.
   · 수동 투입 3열 카드에서 버튼 줄이 한 줄로 붙어 버튼과 이름이 겹치던 문제를 고쳤습니다 —
     한 줄로 만드는 규칙을 자동 모드(body.qwide.autoq)로만 한정했습니다.
   ------------------------------------------------------------------
   v46에서 바뀐 점
   · 🤖 자동매칭 창을 열어도(그리고 🧪 테스트 인원을 넣어도) 저절로 대진표를 짜지 않습니다 —
     지금 인원과 모드별 게임 수·순서만 보여 주고 "게임 수와 순서를 확인한 뒤 [대진표 만들기]를 눌러 주세요"로 기다립니다.
   · 대진표는 [대진표 만들기]를 눌렀을 때만 만들어지고, 그때 결과(통계·표)가 창 안에서 보이도록 스크롤됩니다.
   · 테스트 인원을 넣은 뒤에는 이전에 만들어 둔 표를 지우고 안내만 남겨, 바뀐 인원으로 다시 만들게 합니다.
   · 4명 미만일 때의 안내는 예전과 같습니다.
   ------------------------------------------------------------------
   v45에서 바뀐 점
   · 🤖 자동매칭 창이 3모드 조합으로 바뀌었습니다 — 동일급수 · 혼복 · 섞어서의 게임 수(0~10, 기본 각 2)를
     정하고 ↑ ↓ 로 진행 순서를 바꿔 한 번에 대진표를 짭니다(순서·게임 수는 이 기기에 저장).
   · 각 모드에서 모든 참가자가 정한 게임 수 이상 뛰도록 4명 단위 올림으로 경기 수를 잡습니다
     (4명이 안 되는 성별·혼복 남2여2가 안 되는 경우만 안내 문구로 알립니다).
   · 앞 모드에서 여분을 받아 더 많이 뛴 사람은 다음 모드에서 여분 좌석을 양보해, 최종 인당 게임 수를 고르게 맞춥니다.
   · 같은 파트너 금지 · 연속 출전 금지 · 상대 재회 최소화는 3모드 전체에 걸쳐 지킵니다(모드 경계 포함).
   · 표와 공지용 PNG의 경기마다 모드 배지(동일급수·혼복·섞어서)를 답니다.
   · 자동매칭 창을 태블릿에 맞춰 넓고 크게(최대 980px) — 모드 이름·게임 수 − +·순서 ↑ ↓·
     테스트 인원·대진표 만들기·다시 짜기·이미지 다운로드·대기열 등록 버튼을 손으로 누르기 좋게 키웠습니다.
   · 인원·코트상 어쩔 수 없이 생기는 연속 출전·파트너 중복은 '인원상 최소'로 함께 보여 줍니다.
   ------------------------------------------------------------------
   v44에서 바뀐 점
   · 자동 모드(자동 투입·대기열 넓게)에서는 대기열 카드의 [↑]까지 숨깁니다 —
     [투입]·[취소]에 이어 위로 올리기 버튼도 사라져, 카드가 대기 번호와 선수 이름만으로 훨씬 깔끔하고 크게 보입니다.
   · 버튼 줄이 사라진 만큼 카드의 빈 열·행 간격을 없애 이름이 카드 폭을 그대로 씁니다(이름 크기 자동 맞춤은 그대로).
   · 수동 투입 모드에서는 예전처럼 [↑]·[투입]·[취소]가 모두 보입니다.
   · v43의 자동 대진 완주 모드·대기 번호 38px·이름 실측 확대는 그대로입니다.
   ------------------------------------------------------------------
   v43에서 바뀐 점
   · 🤖 자동 대진 운영이 끝까지 깔끔하게 마무리됩니다 — 대진표 등록 때 '6경기 자동 채우기'를 꺼 두고,
     코트에 대진표 경기가 서 있는 동안에는 대기열 1번이 다시 생기지 않습니다(대진표 종료 후 대기열 1번 무한 생성 버그 차단).
   · 대진표 마지막 경기를 [종료]하면 자동으로 [👥 명단 보기]·[수동 투입]으로 돌아오고
     "자동대진이 완료되었습니다." 안내가 뜹니다(음성 안내도 함께).
   · 대진표를 등록하면 이제 [자동 투입]까지 자동으로 켜집니다(예전에는 손으로 켜야 했습니다).
   · 자동 모드(자동 투입·대기열 넓게)에서는 대기열 카드의 [투입]·[취소]를 숨겨 이름이 그 자리까지 넓게 쓰입니다.
   · 대기열 왼쪽 순번을 큼지막한 원(38px·숫자 20px)으로 키우고, [수동 투입]/[자동 투입] 스위치를 크게 키웠습니다.
   · 대기열 선수 이름을 카드에 잘리지 않는 가장 큰 크기로 실측해 보여 줍니다(폰 22px·태블릿 3열 26px까지).
   · 대기열의 '대진표 n-n' 번호 배지를 없앴습니다 — 이름이 카드 폭을 다 씁니다.
   · 회원 폰 현황(status.html)도 대기 번호를 38px 원으로, 대기열 이름을 실측해 크게 보여 줍니다.
   · 기기 간 동기화에 대진표 경기 표시(mode·slot)를 함께 실어, 다른 기기에서도 대진표 흐름이 그대로 이어집니다.
   · v42의 자동 운영 모드(대기열 3열 넓게 보기)·코트 ⇄ 이동은 그대로입니다.
   ------------------------------------------------------------------
   v42에서 바뀐 점
   · 매칭 대기열 헤더에 [🗂️ 대기열 넓게] 버튼을 붙였습니다 — 자동 운영 모드(대기열 3열 보기).
     · 누르면 왼쪽 대기자 명단과 수동 매칭을 감추고, 대기열이 화면 전체 폭으로 펼쳐집니다.
     · 태블릿·PC(901px 이상)에서는 경기 카드가 3열 그리드, 폰(900px 이하)에서는 지금처럼 한 줄입니다.
     · 카드는 1행 순번·이름·배지, 2행 [↑][투입][취소] — 3열 폭에서도 이름과 버튼이 잘리지 않습니다.
     · [🤖 자동매칭]에서 짠 대진표를 [🚀 대진표대로 대기열 등록]하면 자동으로 켜집니다.
     · [👥 명단 보기]로 언제든 원래 2단 화면으로 돌아가고, 대기열이 다 비면 저절로 돌아옵니다.
     · 켜 둔 상태는 이 기기에만 저장(badminton.board.qwide.v1) — 다른 기기·회원 현황 화면은 그대로입니다.
   · v41의 코트 ⇄ 이동·맞바꾸기는 그대로입니다.
   ------------------------------------------------------------------
   v41에서 바뀐 점
   · 경기 중인 코트의 헤더 왼쪽(코트 N 옆)에 작은 [⇄ 이동] 버튼을 붙였습니다.
     · 누르면 지금 코트를 뺀 나머지 코트가 목록으로 뜹니다 — '코트 3 · 비어 있음 — 그대로 옮기기'
       또는 '코트 2 · 홍길동·김민수 vs … 경기 중 — 맞바꾸기'.
     · 빈 코트를 고르면 그 경기(팀·시작 시각·이벤트·게임 수 반영)를 통째로 옮기고 원래 코트는 빕니다.
     · 경기 중인 코트를 고르면 두 경기를 서로 맞바꿉니다. 경과 시간은 그대로 이어집니다.
     · 옮긴 뒤에는 보드 저장과 회원 폰 현황(status.html)까지 그대로 반영되고, ⋯ → 되돌리기로 취소할 수 있습니다.
   · 버튼 위에서 길게 눌러도 '경기 취소'가 뜨지 않습니다(버튼은 길게 누르기에서 제외).
   · v40의 통합 자동 매칭 창·대진표는 그대로입니다.
   ------------------------------------------------------------------
   v40에서 바뀐 점
   · 위쪽 [🤖 자동매칭]을 누르면 보드 안에 펼쳐지던 칸 없이, 곧바로 통합 자동 매칭 창이 열립니다.
     창 안에서 매칭 방식(실력별 / 상·하위 섞기)과 혼복 비율(0·20·30·50·70·100%)을 함께 고릅니다.
   · 대진표가 중간에 코트를 비우지 않습니다 — 총 M경기·코트 C면이면 T = ceil(M/C) 타임으로,
     마지막 타임의 자투리만 빼고 모든 코트를 꽉 채웁니다(4코트 70경기 → 18타임: 17타임 4경기 + 18타임 2경기).
   · 짜는 순서를 다시 세웠습니다 — ① 같은 파트너 금지(0쌍) ② 연속 출전 금지(가능하면 0건)
     ③ 상대 재회 최소화(3번 이상 몰려 만나지 않게) ④ 매칭 방식(급수 대등·빡겜/즐겜, 상·하위 균형).
   · 혼복은 두 방식 모두에서 비율로 섞습니다 — 30%면 전체 경기의 30%가 혼복, 나머지는 남복·여복입니다.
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
   v35에서 바뀐 점
   · 자동 매칭 박스(실력별·혼복·상·하위)를 위쪽 [🤖 자동매칭] 버튼으로 여닫습니다.
     · 기본은 접힘 — 자동 매칭을 쓰지 않을 때 대기열(대기자) 공간을 넓게 씁니다.
     · 누르면 수동 매칭 박스 바로 아래, 대기열 위에 펼쳐지고 다시 누르면 접힙니다.
     · 펼침 여부는 이 기기에만 저장(badminton.autoPanel.v1)되고, ⋯ 설정의
       '자동 매칭 패널 표시' 스위치와 함께 움직입니다.
   · v34의 기기 간 자동 최신 동기화·이어받기는 그대로입니다.
*/


const VERSION = 'v47';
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
