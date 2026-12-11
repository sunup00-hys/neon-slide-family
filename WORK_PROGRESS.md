# NEON SLIDE 복구 및 배포 진행 현황

최종 갱신: 2026-11-20 KST. 기준 커밋: 3b563a7 (직전 기능 ec0ce28).

## 확인된 상태
- 기존 main 저장소 복구 완료. 기존 코드는 유지한다.
- 배포 stairs-preview.html과 기준 저장소의 SHA-256 일치 확인.
- 실시간 대결 클라이언트와 외부 공통 서버 연동 코드 존재.
- 전체 게임 탭과 메인 화면 대결 신청 영역은 미구현. 페이지마다 추가 링크 코드가 달라 게임 누락 가능.
- 기존 테스트 문서가 참조하는 서버 테스트 소스는 이 저장소에 없음. 과거 테스트 주장을 이번 검증 결과로 재사용하지 않는다.

## 진행 단계
1. [진행] 공통 전체 게임 목록, 모든 페이지 간 이동, 메인 대결 신청 영역
2. [대기] 팝업 닫기 및 모바일 레이아웃, 대결 재접속/사용자 변경 검토
3. [대기] 구문 검사와 실제 두 클라이언트 동작 및 기존 기능 회귀 검증
4. [대기] GitHub Pages 최신 배포 및 바이트 일치 검증

## 재개 방법
이 파일과 git log를 먼저 읽고 완료된 단계를 반복하지 않는다. 단계별 커밋을 남긴다.
미검증 항목은 성공으로 기록하지 않는다. 기존 별/구매/최고기록 데이터를 초기화하지 않는다.


## 2026-11-20 단계 1 실행 기록
- index.html 전체 게임 목록 및 대결 진입 추가: e0a70c2
- stairs-preview.html 동일 메뉴 추가: efc3f64
- 기존 게임 코드 유지, wallet URL 전달 적용.
- 미완료: 나머지 게임 페이지 메뉴 통일, 실제 GitHub Pages 렌더링 및 두 기기 실시간 대결 검증.
- 1단계는 부분 반영 상태이며 최종 완료로 표시하지 않음.

## 2026-11-20 단계 1 추가 작업
- 공통 메뉴 적용: activity(98d5617d), bus(6311fdc4), egg-heist(c1bdc074), history(2a27f984), magic(473c5da6), save-pet(bde62055), sudoku(587ada5f), zoodoku(50f91c40).
- 이전 index, stairs-preview 포함 10개 페이지 반영.
- words.html 및 arrows.html: GitHub fetch_file 반환 콘텐츠가 비어 있어 수정하지 않음. 파일 삭제/덮어쓰기 금지.
- 다음: 두 파일 안전하게 읽기, 페이지 렌더링 검증, 팝업 닫기/모바일 점검.
- 실서비스 정상 동작은 아직 검증되지 않음.

## 2026-11-20 단계 2 부분 반영
- stairs-preview.html 모바일 대결/사용자 선택 다이얼로그 스크롤, 화면 높이, 닫기 버튼 터치 크기 개선: 9e98025d.
- 기존 duelClose 및 cancel 이벤트의 대결 중 기권 확인 동작 확인, 중복 버튼 생성하지 않음.
- words.html(약 5.2MB), arrows.html(약 1.36MB)은 fetch_file 빈 응답이나 fetch URL로 읽힘. 대형 파일을 무리하게 덮어쓰지 않음. 공통 메뉴 미적용 상태.
- 실제 모바일/2클라이언트 동작 검증 미실시. 배포 성공 미확정.

## 2026-11-20 단계 3 검증 착수
- 최신 커밋 8b4df66 및 단계 2 변경 9e98025 확인.
- index.html 및 stairs-preview.html의 일부 코드 구간을 GitHub에서 재확인. 기존 서버 지갑 API와 계단 설정·최고기록 UI가 존재함을 확인.
- 실행 환경에서 GitHub clone 시 DNS 연결 실패. 전체 소스 로컬 구문 검사와 브라우저 2클라이언트 동작 테스트는 수행하지 못함.
- 단계 3은 **미완료**. 성공으로 표시 금지. 다음 작업: 전체 파일 확보 후 JS 구문 검사, 사용자 A/B 대결 초대·수락·동기화·재접속·기권, 별/구매/기록 회귀 테스트. 이후 Pages 배포 검증.
- words.html / arrows.html 공통 메뉴 미반영 상태 유지. 대형 파일의 무검증 덮어쓰기 금지.

## 2026-11-20 단계 3 추가 정적 점검
- GitHub connector로 전체 `stairs-preview.html`(128,969자) 및 `index.html`(502,208자)을 읽음. Git clone은 DNS 오류로 불가.
- `stairs-preview.html`: script 블록 7개(닫는 태그 7개), 중복 HTML id 없음, duelDialog/duelClose/familyProfileDialog/recordDialog/wardrobeStars 관련 코드 존재.
- `index.html`: script 블록 12개(닫는 태그 12개), 중복 HTML id 없음, 공통 별 지갑 관련 코드 존재.
- 이는 구조적 정적 점검일 뿐 JavaScript 파싱 성공이나 실제 기능 작동을 증명하지 않음.
- GitHub Pages URL을 외부 조회 시도했으나 접근 불가. 배포 최신성 및 실시간 대결은 미검증.
- 다음 재개: 실제 브라우저와 2개 세션에서 대결·기권·재접속 검증, JS 파서 검사, Pages 원본 해시 비교. 검증 전 완료 선언 금지.

## 2026-11-20 단계 3 자동 검사 기반 추가
- scripts/check-html-syntax.mjs 생성: e2de133. Node 내장 vm.Script로 index.html/stairs-preview.html의 classic inline JS 구문 검사 및 중복 HTML ID 검사.
- .github/workflows/neon-static-check.yml 생성: 9b8f12f. main push / workflow_dispatch 시 Node 22에서 검사 실행.
- GitHub Actions 실제 실행 결과는 아직 확인하지 못함. 브라우저 기능, 외부 서버, 두 클라이언트 대결 및 Pages 배포 검증을 대체하지 않음.
- 다음: Actions 결과 확인 후 실패 수정, 2인 대결 브라우저 검증, Pages 배포 바이트 비교. 완료 선언 금지.

## 2026-11-20 단계 3 직접 구문 검사 결과
- GitHub connector로 현재 main의 index.html, stairs-preview.html 전체 내용을 가져와 JS Function 파서로 inline classic script 구문 검사.
- index.html: 12/12 통과, stairs-preview.html: 7/7 통과. 발견된 구문 오류 0건.
- GitHub Actions 실행 상태는 확인 불가(커넥터의 commit workflow 조회는 PR 트리거만 지원). git clone은 DNS 오류.
- 이 검사는 JS 구문만 확인. 브라우저 DOM, 런타임 예외, 서버 연동, 2인 실시간 대결 및 Pages 배포 상태는 검증하지 못함.
- 다음: 실제 브라우저에서 두 사용자 초대/수락/진행/기권/재접속 테스트 및 Pages 배포 검증. words.html/arrows.html 공통 메뉴는 별도 미완료.

## 2026-11-20 단계 3 대결 UI 정적 회귀 검사 확대
- scripts/check-html-syntax.mjs에 필수 UI ID 9개와 대결 관련 훅 문자열 5개 검사 추가: 4e929e8.
- GitHub의 stairs-preview.html 전체 소스에서 14개 항목 모두 존재 확인.
- 정적 존재 여부만 검증한 것이며 실제 DOM 이벤트·서버 연결·2인 대결 성공을 뜻하지 않음. GitHub Actions 성공 여부도 아직 미확인.
- 다음 단계: 실제 브라우저 2세션으로 대결 신청/수락/동기화/기권/재접속 검증 및 Pages 파일 비교.

## 2026-11-20 단계 4 Pages 배포 일치 검증 준비
- .github/workflows/neon-pages-verify.yml 신규 생성, 커밋 32ec26e.
- workflow_dispatch 수동 실행 시 실제 Pages의 index.html 및 stairs-preview.html을 저장소 체크아웃 버전과 byte-for-byte 비교. 실패/배포 지연 시 30초 간격 최대 6회 재시도 후 오류 보고.
- 이 워크플로는 등록만 완료. 실제 실행 및 성공 결과는 아직 미확인. 페이지에 외부 접근 시도도 도구에서 실패함.
- GitHub Actions 탭에서 'Verify deployed NEON Pages' -> Run workflow로 실행해 결과 확인 필요. 대결 기능 2인 실사용 검증은 별도.

## 2026-11-20 단계 4 실제 브라우저 스모크 테스트 준비
- scripts/check-pages-browser.mjs 생성: 0a8d7d2. Playwright Chromium으로 실제 Pages 메인/계단 페이지 HTTP, pageerror, 모바일 대결 버튼 및 팝업 열기·닫기 점검.
- .github/workflows/neon-browser-smoke.yml 생성: a905a1d. workflow_dispatch 수동 실행 방식.
- 실제 GitHub Actions 실행 결과는 아직 확인하지 못함. 실패 가능성 있으며 성공으로 기록 금지. 테스트는 대결 신청을 전송하지 않으며 사용자 별/기록 변경 없음.
- 다음: GitHub Actions > NEON browser smoke test > Run workflow 실행, 실패 로그 기반 수정. 이후 두 사용자 서버 대결 테스트 및 배포 일치 검증.

## 2026-11-20 사용자 요청: 계단 게임 일반 화면 90% 축소
- stairs-preview.html의 일반 .page에 CSS zoom: .9 적용, immersive 전체 화면은 제외: a6ca044.
- GitHub 파일 재조회로 스타일 저장 확인. 실제 모바일 렌더링 및 Pages 반영은 아직 검증하지 못함.
- 별/기록/캐릭터 데이터 수정 없음.

## 2026-11-20 사용자 요청: 대결 전체 화면 및 캐릭터 선택
- stairs-preview.html: 기존 duel.viewActive 진입의 setLarge(true) 유지하여 대결은 immersive 전체 화면 강제.
- 대결 HUD 상단에 '🎭 캐릭터 설정' 버튼 및 dialog 추가. 기존 #characters DOM을 임시 이동하여 원래 선택 이벤트와 캐릭터 데이터를 재사용, 닫으면 원위치. 대결 종료 시 dialog 정리.
- 커밋 e23e4cb. GitHub 소스 재조회 후 classic inline JS 7/7 구문 검사 통과.
- 실제 모바일 렌더링 및 2인 대결 서버 동작, Pages 배포 반영은 아직 검증하지 못함.

## 2026-11-20 사용자 스크린샷 기반 대결 화면 80% 줌아웃
- 좌우 대결 레인에 계단/캐릭터가 너무 커 잘려 보이는 현상 확인. duelDrawLane에서 레인 중앙 기준 canvas 월드 transform을 0.8배로 조정하고 보이는 계단 범위를 확대.
- stairs-preview.html 커밋 2567c31. 레인 배경, 점수 HUD, 조작 버튼은 기존 크기 유지.
- GitHub 재조회 및 inline JS 7개 구문 검사 통과. 실제 배포 화면 렌더링은 아직 검증하지 못함.

## 2026-11-20 대결 계단 가시 개수 확대 (스크린샷 2장 기반)
- 이전 80% 월드 배율로는 계단 좌우 잘림이 지속됨을 사용자 스크린샷에서 확인.
- duelDrawLane 월드 배율을 0.8에서 0.55로 낮춰 각 사용자 레인에서 계단과 캐릭터가 작아지고 더 많은 계단을 표시하도록 수정: b9d911d.
- 렌더링 계단 범위 계산을 STEP_Y 기반으로 변경해 축소 시 상단 계단이 누락되지 않도록 조정.
- GitHub 파일 재조회 및 inline script 구문 검사 7/7 통과. 실제 배포 화면은 미검증.

## 2026-11-20 알 훔치기 3D 동작 1차 개선
- 기존 egg-heist.html은 이미 Three.js 3D 게임임. 플레이어 다리 교차/좌우 흔들림/상하 바운스 및 추격 시 빠른 달리기 동작 추가.
- 어미 몬스터 추격 중 상하 바운스, 몸통 기울기 및 미세 스케일 변화 추가: 74938eb.
- 기존 게임 진행/별/알/구매/충돌 로직 변경 없음. 계단 게임 2D 캐릭터 아틀라스와 3D 모델 통합은 아직 구현되지 않음.
- 실제 모바일 WebGL 실행 및 배포 반영은 아직 검증하지 못함. 다음: 캐릭터 비주얼 통합 설계 및 렌더링 테스트.

## 2026-11-20 알 훔치기 실제 3D 캐릭터 및 속도감 강화
- 사용자 요청에 따라 이전 평면 textured avatar 방식 제거, Three.js 머리·몸통·얼굴·장식 및 기존 관절형 팔/다리로 3D 캐릭터 구성. 캐릭터별 왕관/닌자 머리띠/헬멧 등 변형.
- 달리기 애니메이션 몸통 기울기와 바운스 추가, 질주/추격 시 카메라 FOV 48→59/68, 추적 거리 축소, 미세 카메라 흔들림, 추격 파티클 활성화.
- egg-heist.html 커밋 c8b8793. GitHub 재조회 및 inline script 3개 구문 검사 통과.
- 실제 모바일 WebGL 시각 검증과 배포 상태는 아직 미검증. 캐릭터 무료화 서버 로직은 미완료.

## 2026-11-20 알 훔치기 멀미 유발 화면 흔들림 긴급 제거
- 사용자 실제 체감: 3D 변화가 눈에 띄지 않고 화면 흔들림으로 멀미 우려.
- 카메라 shake, 달리기/추격 FOV 59/68 변경, 과도한 캐릭터 상하/좌우 bob 제거. FOV 48 안정화, 카메라 이동 완만하게 조정: 6f389d0.
- GitHub 재조회 및 inline JS 3개 구문 검사 통과. 실제 Pages 배포 및 모바일 시각 검증은 미완료.
- 3D 캐릭터 외형 품질과 속도감은 여전히 개선 필요. 추가 흔들림 효과 재도입 금지.

## 2026-12-11 가족 체스 추가
- chess.html: 입문/쉬움/보통/어려움 AI, 같은 기기 2인 모드, 백/흑 선택, 기물 이동 안내, 되돌리기, 기권, 판 뒤집기, 새로고침 후 이어하기.
- chess.js 1.4.0 기물 규칙: 캐슬링, 앙파상, 승격 선택, 체크메이트와 무승부 판정. 라이선스 licenses/CHESS-JS-LICENSE.txt.
- 기존 공통 사용자/별 지갑/기록 API 연결. AI 난이도별 최초 비보조 승리 3별, 서버 이동 재검증 및 요청/대국 중복 보상 방지. 2인전/되돌리기 보상 없음.
- 모든 현재 게임 메뉴에 체스 링크 추가, wallet 전달. 활동 화면 체스 집계 추가.
- 검증: 변경 페이지 inline JS 구문 검사, 서버 테스트 27개 통과. 브라우저에서 AI 응수/되돌리기/2인 이동/체크메이트 결과 확인.
- 배포 상태는 작업 최종 응답 및 GitHub Actions에서 확인.

## 2026-12-11 가족 초대 체스
- 가족 초대 모드 추가: 각자 기기에서 대기실 접속, 온라인 상대 초대, 수락/거절/취소, 백/흑 배정.
- 서버가 차례/합법 수/대국 버전을 검증하고 중복 이동 재전송을 처리. 2초 폴링, 새로고침 복원, 5분 연결 종료 판정.
- 승패와 기권을 두 사용자 기록/활동에 한 번씩 반영. AI 난이도별 최초승 별 정책 유지, 초대 대국 별 지급 없음.
- 대기실 폴링은 반복 요청 영수증을 쌓지 않음. 동시 입력/다른 참가자 조작/세션 토큰 노출 방지 검사.
- 검증: 서버 관련 테스트 29개 통과, 추가 통합 검증에서 양쪽 활동 중복 방지 확인. 실제 두 브라우저에서 초대·수락·백 이동·흑 응수·새로고침·기권·양쪽 결과/기록 확인.
