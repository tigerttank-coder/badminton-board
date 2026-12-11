/* =====================================================================
   내멋대로78 배드민턴 게임보드 — 회원 폰 '실시간 현황(status.html)' 공유 저장소
   ---------------------------------------------------------------------
   쓰는 법 (처음 한 번, 약 3분)
     1) script.google.com → 새 프로젝트
     2) 이 파일 내용을 전부 붙여넣고 저장(💾)
     3) 배포 → 새 배포 → 유형 [웹 앱]
        · 설명: 내멋대로78 현황
        · 다음 사용자로 실행: 나
        · 액세스 권한이 있는 사용자: 모든 사용자      ← 이게 '모든 사용자'여야 회원 폰에서 열립니다
     4) 나온 웹 앱 주소(…/exec)를 태블릿 게임보드의
        [⋯ → 📡 현황 동기화] 칸에 붙여넣고 [저장하고 연결 확인]
     5) 코드를 고친 뒤에는 배포 → 배포 관리 → ✏️ 수정 → 버전 [새 버전] → 배포

   동작
     · doPost  : 태블릿이 보낸 현황 JSON(약 3~6KB)을 이 스크립트의 속성에 저장
     · doGet   : 회원 폰이 5초마다 읽어 갑니다. callback=… 이 붙으면 JSONP(script 태그)로 응답
     · 개인정보: 이름·급수·성별·게임 수만 저장합니다(전화번호·뒤 4자리는 보내지 않음)
   ===================================================================== */

var PROP_KEY = 'board_state_v1';
var BIG_FILE = 'badminton-board-state.json';   // 9KB를 넘을 때만 쓰는 Drive 파일

function doGet(e) {
  var raw = readState();
  var cb = (e && e.parameter && e.parameter.callback) || '';
  if (cb && /^[A-Za-z0-9_$.]{1,64}$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + raw + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(raw)
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var body = (e && e.postData && e.postData.contents) || '';
  var data = null;
  try { data = JSON.parse(body); } catch (err) { data = null; }
  if (!data || !data.v || !data.courts || !data.players) {
    return json_('{"ok":false,"error":"bad_body"}');
  }
  var text = JSON.stringify(data);
  writeState(text);
  return json_('{"ok":true,"bytes":' + text.length + '}');
}

function readState() {
  var props = PropertiesService.getScriptProperties();
  var raw = props.getProperty(PROP_KEY);
  if (raw === BIG_FILE) {
    try {
      var files = DriveApp.getFilesByName(BIG_FILE);
      if (files.hasNext()) return files.next().getBlob().getDataAsString('UTF-8');
    } catch (err) {}
  }
  return raw || '{"v":1,"empty":true}';
}

function writeState(text) {
  var props = PropertiesService.getScriptProperties();
  if (text.length < 8500) {
    props.setProperty(PROP_KEY, text);
    return;
  }
  // 속성 값은 9KB까지 — 넘으면 Drive 파일에 두고 표시만 남긴다
  var files = DriveApp.getFilesByName(BIG_FILE);
  if (files.hasNext()) {
    files.next().setContent(text);
  } else {
    DriveApp.createFile(BIG_FILE, text, MimeType.PLAIN_TEXT);
  }
  props.setProperty(PROP_KEY, BIG_FILE);
}

function json_(s) {
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);
}
