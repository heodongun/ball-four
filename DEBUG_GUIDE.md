# 🐛 디버깅 가이드

## 왼쪽 화살표 키 문제 진단

### 1. 개발 서버 실행
```bash
npm run dev
```

### 2. 브라우저 콘솔 열기
- **Chrome/Safari**: `Cmd + Option + J` (맥)
- **Firefox**: `Cmd + Option + K` (맥)

### 3. 테스트 순서

#### Step 1: 키 입력 확인
왼쪽 화살표 키(←)를 눌렀을 때 콘솔에 다음이 표시되어야 합니다:
```
Key pressed: ArrowLeft
P2 ArrowLeft pressed, P2.charging: false
Starting charge for P2
startCharging called for P2
Charging P2, increment: 0.5
Charging P2, increment: 0.5
...
```

#### Step 2: 파워 업데이트 확인
충전 중일 때 콘솔에 다음이 반복 표시되어야 합니다:
```
UPDATE_CHARGE: P2, current: 0, new: 0.5
UPDATE_CHARGE: P2, current: 0.5, new: 1
UPDATE_CHARGE: P2, current: 1, new: 1.5
...
```

#### Step 3: 발사 확인
왼쪽 화살표 키를 떼면:
```
P2 ArrowLeft released, firing
```

### 4. 문제 진단

#### 케이스 1: "Key pressed: ArrowLeft"가 안 보임
**문제**: 키 이벤트가 감지되지 않음
**원인**:
- 다른 프로그램이 키를 가로챔
- 브라우저 창에 포커스가 없음

**해결**:
1. 게임 화면을 클릭해서 포커스
2. 다른 프로그램 종료
3. 브라우저 재시작

#### 케이스 2: "P2.charging: true"가 계속 표시
**문제**: charging 상태가 false로 돌아오지 않음
**원인**: START_CHARGING 액션이 제대로 처리되지 않음

**해결**:
```bash
# 브라우저 캐시 삭제 후 재시작
# 또는
npm run build
npm run dev
```

#### 케이스 3: "Starting charge for P2"까지만 보임
**문제**: startCharging 함수가 호출되지 않음
**원인**: 함수 스코프 문제

**확인**:
```javascript
// GameArena.jsx 확인
const startCharging = (playerId) => { ... }
```

#### 케이스 4: "Charging P2"가 안 보임
**문제**: setInterval이 작동하지 않음
**원인**: chargeTimers.current가 제대로 설정되지 않음

#### 케이스 5: "UPDATE_CHARGE"가 안 보임
**문제**: dispatch가 작동하지 않음 또는 reducer에서 처리 안 됨

**확인**:
1. gameReducer.js의 UPDATE_CHARGE 케이스 확인
2. MAX_POWER import 확인

### 5. 수동 테스트

콘솔에서 직접 실행:
```javascript
// 1. State 확인
console.log('P2 state:', window.gameState?.players?.P2);

// 2. 키 이벤트 수동 발생
const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
window.dispatchEvent(event);
```

### 6. 일반적인 해결 방법

#### 방법 1: 하드 리프레시
```
Cmd + Shift + R (맥)
```

#### 방법 2: 완전 재빌드
```bash
rm -rf node_modules dist
npm install
npm run dev
```

#### 방법 3: 브라우저 캐시 삭제
Chrome:
1. 개발자 도구 열기
2. Network 탭
3. "Disable cache" 체크

### 7. 예상되는 정상 로그 출력

```
Key pressed: ArrowLeft
P2 ArrowLeft pressed, P2.charging: false
Starting charge for P2
startCharging called for P2
Charging P2, increment: 0.5
UPDATE_CHARGE: P2, current: 0, new: 0.5
Charging P2, increment: 0.5
UPDATE_CHARGE: P2, current: 0.5, new: 1
Charging P2, increment: 0.5
UPDATE_CHARGE: P2, current: 1, new: 1.5
... (계속 반복)
UPDATE_CHARGE: P2, current: 14.5, new: 15
UPDATE_CHARGE: P2, current: 15, new: 15 (최대치)
P2 ArrowLeft released, firing
```

### 8. 로그가 정상인데도 화면에 안 보이는 경우

#### 문제: 파워 바가 UI에 표시되지 않음
**확인 사항**:
1. Player.jsx의 파워 바 렌더링 코드
2. CSS가 제대로 로드되었는지

**Player.jsx 확인**:
```jsx
{player.charging && (
  <div className={styles.powerBar}>
    <div
      className={styles.powerFill}
      style={{ width: `${powerPercent}%`, backgroundColor: ammo.color }}
    />
  </div>
)}
```

### 9. 결과 보고

문제를 찾으면 다음 정보를 기록하세요:

```
문제 발생 단계: Step _____
콘솔 마지막 로그:


예상 동작:


실제 동작:


브라우저:
OS:
Node 버전:
```

### 10. 긴급 해결책

모든 것이 실패하면, 간단한 테스트 버전으로 변경:

P2 발사 키를 스페이스바로 임시 변경:
```javascript
// GameArena.jsx에서
if (e.key === ' ' && !state.players.P2.charging) {
  // P2 충전 시작
}
```

이렇게 하면 최소한 게임을 플레이할 수 있습니다.
