import React, { useEffect, useReducer, useRef } from 'react';
import { gameReducer, initialState } from '../gameReducer';
import { ARENA_WIDTH, ARENA_HEIGHT, ANGLE_STEP, POWER_STEP, WEAPONS } from '../constants';
import { getTerrainHeightAt } from '../terrain';
import styles from './GameArena.module.css';

const GameArena = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const canvasRef = useRef(null);
  const animationRef = useRef();
  const timerRef = useRef();

  // Game loop
  useEffect(() => {
    const gameLoop = () => {
      dispatch({ type: 'UPDATE_PHYSICS' });
      animationRef.current = requestAnimationFrame(gameLoop);
    };

    animationRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Turn timer
  useEffect(() => {
    if (state.turnPhase === 'aiming' && !state.gameOver) {
      timerRef.current = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [state.turnPhase, state.gameOver, state.currentTurn]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (state.gameOver || state.turnPhase !== 'aiming') return;

      const gameKeys = ['w', 'W', 's', 'S', 'a', 'A', 'd', 'D', 'q', 'Q', 'e', 'E', ' ',
                        'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', '[', ']'];
      if (gameKeys.includes(e.key)) {
        e.preventDefault();
      }

      const currentPlayer = state.currentTurn;

      // P1 Controls
      if (currentPlayer === 'P1') {
        if (e.key === 'w' || e.key === 'W') {
          dispatch({ type: 'UPDATE_ANGLE', payload: { playerId: 'P1', delta: ANGLE_STEP } });
        }
        if (e.key === 's' || e.key === 'S') {
          dispatch({ type: 'UPDATE_ANGLE', payload: { playerId: 'P1', delta: -ANGLE_STEP } });
        }
        if (e.key === 'a' || e.key === 'A') {
          dispatch({ type: 'UPDATE_POWER', payload: { playerId: 'P1', delta: -POWER_STEP } });
        }
        if (e.key === 'd' || e.key === 'D') {
          dispatch({ type: 'UPDATE_POWER', payload: { playerId: 'P1', delta: POWER_STEP } });
        }
        if (e.key === 'q' || e.key === 'Q') {
          dispatch({ type: 'CHANGE_WEAPON', payload: { playerId: 'P1', direction: -1 } });
        }
        if (e.key === 'e' || e.key === 'E') {
          dispatch({ type: 'CHANGE_WEAPON', payload: { playerId: 'P1', direction: 1 } });
        }
        if (e.key === ' ') {
          dispatch({ type: 'FIRE', payload: { playerId: 'P1' } });
        }
      }

      // P2 Controls
      if (currentPlayer === 'P2') {
        if (e.key === 'ArrowUp') {
          dispatch({ type: 'UPDATE_ANGLE', payload: { playerId: 'P2', delta: ANGLE_STEP } });
        }
        if (e.key === 'ArrowDown') {
          dispatch({ type: 'UPDATE_ANGLE', payload: { playerId: 'P2', delta: -ANGLE_STEP } });
        }
        if (e.key === 'ArrowLeft') {
          dispatch({ type: 'UPDATE_POWER', payload: { playerId: 'P2', delta: -POWER_STEP } });
        }
        if (e.key === 'ArrowRight') {
          dispatch({ type: 'UPDATE_POWER', payload: { playerId: 'P2', delta: POWER_STEP } });
        }
        if (e.key === '[') {
          dispatch({ type: 'CHANGE_WEAPON', payload: { playerId: 'P2', direction: -1 } });
        }
        if (e.key === ']') {
          dispatch({ type: 'CHANGE_WEAPON', payload: { playerId: 'P2', direction: 1 } });
        }
        if (e.key === ' ') {
          dispatch({ type: 'FIRE', payload: { playerId: 'P2' } });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [state.gameOver, state.turnPhase, state.currentTurn]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, ARENA_WIDTH, ARENA_HEIGHT);

    // Draw terrain
    ctx.fillStyle = '#654321';
    for (let x = 0; x < ARENA_WIDTH; x++) {
      const height = state.terrain[x];
      const y = ARENA_HEIGHT - height;
      ctx.fillRect(x, y, 1, height);
    }

    // Draw players
    Object.values(state.players).forEach(player => {
      const isCurrentTurn = player.id === state.currentTurn;

      // Player body (tank)
      ctx.fillStyle = isCurrentTurn ? '#ffff00' : '#00ffff';
      ctx.fillRect(player.x, player.y, 20, 20);

      // Barrel (aim line)
      const angleRad = (player.angle * Math.PI) / 180;
      const barrelLength = 25;
      const barrelEndX = player.x + 10 + Math.cos(angleRad) * barrelLength * (player.id === 'P1' ? 1 : -1);
      const barrelEndY = player.y + 10 - Math.sin(angleRad) * barrelLength;

      ctx.strokeStyle = WEAPONS[player.weaponKey].color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(player.x + 10, player.y + 10);
      ctx.lineTo(barrelEndX, barrelEndY);
      ctx.stroke();
    });

    // Draw projectiles
    state.projectiles.forEach(proj => {
      const weapon = WEAPONS[proj.weaponKey];
      ctx.fillStyle = weapon.color;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, weapon.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw explosions
    state.explosions.forEach(exp => {
      const age = Date.now() - exp.createdAt;
      const alpha = 1 - age / 500;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = exp.color;
      ctx.beginPath();
      ctx.arc(exp.x, exp.y, exp.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Draw trajectory prediction (only during aiming phase)
    if (state.turnPhase === 'aiming' && !state.gameOver) {
      const player = state.players[state.currentTurn];
      const weapon = WEAPONS[player.weaponKey];

      // Calculate initial velocity (matches firing speed)
      const angleRad = (player.angle * Math.PI) / 180;
      const speed = (player.power / 100) * 20 * weapon.speed;
      let vx = Math.cos(angleRad) * speed * (player.id === 'P1' ? 1 : -1);
      let vy = -Math.sin(angleRad) * speed;

      let x = player.x + 10;
      let y = player.y + 10;

      // Simulate trajectory
      ctx.strokeStyle = weapon.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.moveTo(x, y);

      const maxSteps = 300; // Increased to ensure we reach ground
      let hitGround = false;

      for (let i = 0; i < maxSteps && !hitGround; i++) {
        // Apply wind and gravity (skip for laser)
        if (weapon.name !== 'Laser') {
          vx += state.wind * 0.01;
          vy += 0.3; // GRAVITY
        }

        x += vx;
        y += vy;

        // Check terrain collision first (most important)
        if (x >= 0 && x < ARENA_WIDTH && y < ARENA_HEIGHT) {
          const groundY = ARENA_HEIGHT - state.terrain[Math.floor(x)];
          if (y >= groundY) {
            // Draw final point at ground
            ctx.lineTo(x, y);
            hitGround = true;
            break;
          }
        }

        // Check if out of horizontal bounds or too far down
        if (x < 0 || x > ARENA_WIDTH || y > ARENA_HEIGHT) {
          break;
        }

        // Draw point
        ctx.lineTo(x, y);
      }

      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }
  });

  const handleReset = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  const currentPlayer = state.players[state.currentTurn];
  const currentWeapon = WEAPONS[currentPlayer.weaponKey];

  return (
    <div className={styles.container}>
      <div className={styles.arena}>
        <canvas
          ref={canvasRef}
          width={ARENA_WIDTH}
          height={ARENA_HEIGHT}
          className={styles.canvas}
        />

        {/* HUD */}
        <div className={styles.hud}>
          {/* P1 Info */}
          <div className={styles.playerInfo}>
            <div className={styles.playerName} style={{ color: '#00ffff' }}>P1</div>
            <div className={styles.hp}>HP: {state.players.P1.hp}</div>
            <div className={styles.stats}>
              Angle: {Math.round(state.players.P1.angle)}°<br />
              Power: {Math.round(state.players.P1.power)}%
            </div>
          </div>

          {/* Center Info */}
          <div className={styles.centerInfo}>
            <div className={styles.turnDisplay}>
              {state.currentTurn}'s Turn
            </div>
            <div className={styles.timer}>
              Time: {state.turnTimeLeft}s
            </div>
            <div className={styles.wind}>
              Wind: {state.wind > 0 ? '→' : state.wind < 0 ? '←' : '•'} {Math.abs(state.wind)}
            </div>
            <div className={styles.weaponDisplay}>
              <span style={{ color: currentWeapon.color }}>{currentWeapon.name}</span>
              {currentPlayer.inventory[currentPlayer.weaponKey] !== Infinity &&
                ` (${currentPlayer.inventory[currentPlayer.weaponKey]})`
              }
            </div>
          </div>

          {/* P2 Info */}
          <div className={styles.playerInfo}>
            <div className={styles.playerName} style={{ color: '#00ffff' }}>P2</div>
            <div className={styles.hp}>HP: {state.players.P2.hp}</div>
            <div className={styles.stats}>
              Angle: {Math.round(state.players.P2.angle)}°<br />
              Power: {Math.round(state.players.P2.power)}%
            </div>
          </div>
        </div>

        {/* Weapon Inventory */}
        <div className={styles.inventory}>
          {Object.keys(currentPlayer.inventory).map(weaponKey => {
            const weapon = WEAPONS[weaponKey];
            const count = currentPlayer.inventory[weaponKey];
            const isSelected = weaponKey === currentPlayer.weaponKey;

            return (
              <div
                key={weaponKey}
                className={`${styles.weaponSlot} ${isSelected ? styles.selected : ''}`}
                style={{ borderColor: weapon.color }}
              >
                <div style={{ color: weapon.color }}>{weapon.name}</div>
                <div className={styles.count}>
                  {count === Infinity ? '∞' : count}
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls Help */}
        <div className={styles.controls}>
          <div className={styles.controlGroup}>
            <h3>P1</h3>
            <p>W/S: Angle | A/D: Power</p>
            <p>Q/E: Weapon | Space: Fire</p>
          </div>
          <div className={styles.controlGroup}>
            <h3>P2</h3>
            <p>↑/↓: Angle | ←/→: Power</p>
            <p>[/]: Weapon | Space: Fire</p>
          </div>
        </div>

        {/* Game Over Screen */}
        {state.gameOver && (
          <div className={styles.gameOver}>
            <div className={styles.gameOverContent}>
              <h1 className={styles.winner}>{state.winner} WINS!</h1>
              <button className={styles.resetButton} onClick={handleReset}>
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameArena;
