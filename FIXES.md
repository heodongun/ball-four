# 🔧 수정 사항 (Fixes)

## 버전 1.4 - 키 반복 입력 문제 해결 ✅

### 문제점
- 왼쪽 화살표(←)를 누르면 충전이 시작되지 않음
- 콘솔 로그: `P2.charging: true` (처음부터 true)
- 원인: 키를 누르고 있을 때 OS가 keydown 이벤트를 반복 발생
- React state 업데이트가 비동기라서 여러 번 START_CHARGING 실행됨

### 해결 방법 (최종)
- **State 대신 chargeTimers.current로 중복 체크**
- `!state.players.P2.charging` ❌ → `!chargeTimers.current.P2` ✅
- 타이머가 있으면 이미 충전 중이므로 중복 실행 방지
- 동기적으로 즉시 확인 가능

### 수정 전 (문제)
```javascript
if (e.key === 'ArrowLeft' && !state.players.P2.charging) {
  // state 업데이트가 느려서 여러 번 실행됨
  dispatch({ type: 'START_CHARGING', ... });
  startCharging('P2');
}
```

### 수정 후 (해결)
```javascript
if (e.key === 'ArrowLeft' && !chargeTimers.current.P2) {
  // 타이머로 즉시 확인, 중복 방지
  dispatch({ type: 'START_CHARGING', ... });
  startCharging('P2');
}
```

### 수정된 파일
- `src/components/GameArena.jsx` - 충전 조건을 chargeTimers로 변경
- `src/gameReducer.js` - UPDATE_CHARGE 로직 개선 (v1.3)

---

## 버전 1.3 - 충전 시스템 버그 수정

### 문제점
- Stale closure 문제로 파워 충전이 제대로 작동하지 않음

### 해결 방법
- `startCharging` 함수에서 state를 직접 참조하지 않도록 수정
- Reducer에서 현재 파워 값을 기반으로 증가량 계산
- 클로저 문제 완전 해결

### 수정된 파일
- `src/components/GameArena.jsx` - startCharging 함수 수정
- `src/gameReducer.js` - UPDATE_CHARGE 액션 로직 개선

---

## 버전 1.2 - 맥북 호환성 개선

### 문제점
- 맥북에는 PageUp/PageDown 키가 없음
- P2 플레이어가 탄약을 변경할 수 없음

### 해결 방법
- P2 탄약 변경 키를 `[`와 `]`로 변경
- 모든 키보드에서 사용 가능한 표준 키로 교체

---

## 버전 1.1 - 키보드 제어 개선

### 문제점
- 화살표 키(↑/↓)를 누르면 페이지가 스크롤됨
- 게임 플레이 중 브라우저의 기본 동작이 방해됨

### 해결 방법

#### 1. 이벤트 기본 동작 차단 (GameArena.jsx)
```javascript
// 게임 컨트롤 키 목록
const gameKeys = ['w', 'W', 's', 'S', 'q', 'Q', 'e', 'E', 'd', 'D',
                  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
                  'PageUp', 'PageDown'];

// 키 입력 시 기본 동작 차단
if (gameKeys.includes(e.key)) {
  e.preventDefault();
}
```

#### 2. 페이지 스크롤 완전 차단 (index.css)
```css
body {
  overflow: hidden;      /* 스크롤 완전 차단 */
  position: fixed;       /* 뷰포트 고정 */
  width: 100%;
  height: 100%;
}
```

### 적용된 개선사항
✅ 화살표 키로 페이지가 스크롤되지 않음
✅ 모든 게임 컨트롤 키가 게임에만 영향을 줌
✅ 브라우저 기본 동작 완전 차단
✅ 모든 키보드(맥북 포함)에서 사용 가능

### 최종 컨트롤 키 설정
**Player 1:**
- W/S: 조준
- Q/E: 탄약 변경
- D: 충전 & 발사

**Player 2:**
- ↑/↓: 조준
- `[` / `]`: 탄약 변경
- ←: 충전 & 발사

### 테스트 방법
1. 게임 실행: `npm run dev`
2. 화살표 키(↑/↓) 눌러보기 → 페이지 스크롤 없이 조준 각도만 변경
3. `[` / `]` 눌러보기 → 탄약 변경
4. 모든 키가 게임에만 영향을 주는지 확인

### 추가 정보
- 수정된 파일:
  - `/src/components/GameArena.jsx` - 키 이벤트에 preventDefault() 추가, P2 탄약 키 변경
  - `/src/index.css` - body 스타일에 overflow: hidden 추가

- 영향받는 키:
  - P1: W, S, Q, E, D
  - P2: ↑, ↓, `[`, `]`, ←

이제 게임을 더욱 쾌적하게 플레이할 수 있습니다! 🎮
