# 블록 아웃 · 가족게임

- 참고: 사용자 첨부 Block Out! 광고 화면, https://apps.apple.com/us/app/block-out-color-sort-puzzle/id6752672568 , https://www.youtube.com/watch?v=V-btP2CDWJw
- 자체 제작 30단계. 첫 판은 흑백/노랑 기둥, 이후 네 가지 색의 블록과 출구.
- 터치/마우스 드래그, 방향 버튼, 키보드, 되돌리기, 무료 힌트, 전체 화면, 단계 선택.
- 기존 `/api/words` 공통 사용자·지갑·꾸미기·활동 집계를 재사용. `blockStart`, `blockFinish`, `blockOverview` 추가.
- 서버가 초기 보드부터 모든 이동을 재실행해 완료를 확인. 단계별 첫 완료만 별 3개. operationId와 run 상태로 중복 지급 방지.
- 실행 중 보드·이동·저장 대기 요청은 사용자별 임시 저장, 실패 시 같은 요청으로 재시도.
- 기존 게임 메뉴에 진입 링크만 추가. wallet 인자 유지.
- 30단계 해답 재실행 검사 통과. 브라우저에서 드래그 탈출, 힌트, 방향 버튼, 되돌리기와 단계 선택 확인.
- 실제 Android/iOS 기기의 손가락 조작은 별도 확인 필요.
