import React from 'react';
import { PLAYER_WIDTH, PLAYER_HEIGHT, AMMO_TYPES } from '../constants';
import { degToRad } from '../utils';
import styles from './Player.module.css';

const Player = ({ player, isCurrentTurn }) => {
  const style = {
    left: `${player.x}px`,
    top: `${player.y}px`,
    width: `${PLAYER_WIDTH}px`,
    height: `${PLAYER_HEIGHT}px`,
  };

  const hpPercent = (player.hp / 100) * 100;
  const powerPercent = (player.power / 15) * 100;

  // Calculate aim line
  const centerX = player.x + PLAYER_WIDTH / 2;
  const centerY = player.y + PLAYER_HEIGHT / 2;
  const aimLength = 50;
  const rad = degToRad(player.angle);
  const aimEndX = centerX + Math.cos(rad) * aimLength;
  const aimEndY = centerY - Math.sin(rad) * aimLength;

  const ammo = AMMO_TYPES[player.ammoType];

  return (
    <>
      <div className={`${styles.player} ${isCurrentTurn ? styles.currentTurn : ''}`} style={style}>
        <div className={styles.playerBody}>
          {player.id}
          {isCurrentTurn && <div className={styles.turnBadge}>YOUR TURN</div>}
        </div>
      </div>

      {/* Aim line */}
      <svg
        className={styles.aimLine}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <line
          x1={centerX}
          y1={centerY}
          x2={aimEndX}
          y2={aimEndY}
          stroke={ammo.color}
          strokeWidth="2"
          strokeDasharray="5,5"
        />
      </svg>

      {/* Player HUD */}
      <div
        className={styles.hud}
        style={{
          left: player.id === 'P1' ? '10px' : 'auto',
          right: player.id === 'P2' ? '10px' : 'auto',
          top: '10px',
        }}
      >
        <div className={styles.playerName}>{player.id}</div>
        <div className={styles.hpBar}>
          <div
            className={styles.hpFill}
            style={{
              width: `${hpPercent}%`,
              backgroundColor: hpPercent > 50 ? '#00ff00' : hpPercent > 25 ? '#ffff00' : '#ff0000',
            }}
          />
        </div>
        <div className={styles.hpText}>{player.hp} HP</div>
        <div className={styles.ammo} style={{ color: ammo.color }}>
          {ammo.name}
        </div>
        {player.charging && (
          <div className={styles.powerBar}>
            <div
              className={styles.powerFill}
              style={{ width: `${powerPercent}%`, backgroundColor: ammo.color }}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default Player;
