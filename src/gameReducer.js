import {
  ARENA_WIDTH,
  ARENA_HEIGHT,
  PLAYER_START_HP,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  GRAVITY,
  WEAPONS,
  WEAPON_ORDER,
  MAX_POWER,
  TURN_TIME_LIMIT,
  WIND_MIN,
  WIND_MAX,
} from './constants';
import {
  generateTerrain,
  flattenArea,
  destroyTerrainCircle,
  getTerrainHeightAt,
  isPointInTerrain,
} from './terrain';

// Initialize terrain
const initialTerrain = generateTerrain();

// Flatten areas for players (far apart for big map)
const p1X = 150;
const p2X = ARENA_WIDTH - 150;
flattenArea(initialTerrain, p1X, 80);
flattenArea(initialTerrain, p2X, 80);

// Initialize weapon inventory
const initWeaponInventory = () => {
  const inventory = {};
  WEAPON_ORDER.forEach(weaponKey => {
    inventory[weaponKey] = WEAPONS[weaponKey].count;
  });
  return inventory;
};

export const initialState = {
  terrain: initialTerrain,
  wind: Math.floor(Math.random() * (WIND_MAX - WIND_MIN + 1)) + WIND_MIN,
  players: {
    P1: {
      id: 'P1',
      x: p1X,
      y: ARENA_HEIGHT - getTerrainHeightAt(initialTerrain, p1X) - PLAYER_HEIGHT,
      hp: PLAYER_START_HP,
      angle: 45,
      power: 50,
      charging: false,
      weaponKey: 'MISSILE',
      weaponIndex: 0,
      inventory: initWeaponInventory(),
      vy: 0, // vertical velocity for falling
    },
    P2: {
      id: 'P2',
      x: p2X,
      y: ARENA_HEIGHT - getTerrainHeightAt(initialTerrain, p2X) - PLAYER_HEIGHT,
      hp: PLAYER_START_HP,
      angle: 135,
      power: 50,
      charging: false,
      weaponKey: 'MISSILE',
      weaponIndex: 0,
      inventory: initWeaponInventory(),
      vy: 0,
    },
  },
  projectiles: [],
  explosions: [],
  gameOver: false,
  winner: null,
  currentTurn: 'P1',
  turnPhase: 'aiming', // 'aiming', 'firing', 'waiting'
  turnTimeLeft: TURN_TIME_LIMIT,
};

let projectileIdCounter = 0;
let explosionIdCounter = 0;

export const gameReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_ANGLE': {
      const { playerId, delta } = action.payload;
      const player = state.players[playerId];
      let newAngle = player.angle + delta;

      // Clamp angle based on player side
      if (playerId === 'P1') {
        newAngle = Math.max(0, Math.min(180, newAngle));
      } else {
        newAngle = Math.max(0, Math.min(180, newAngle));
      }

      return {
        ...state,
        players: {
          ...state.players,
          [playerId]: { ...player, angle: newAngle },
        },
      };
    }

    case 'UPDATE_POWER': {
      const { playerId, delta } = action.payload;
      const player = state.players[playerId];
      const newPower = Math.max(0, Math.min(MAX_POWER, player.power + delta));

      return {
        ...state,
        players: {
          ...state.players,
          [playerId]: { ...player, power: newPower },
        },
      };
    }

    case 'CHANGE_WEAPON': {
      const { playerId, direction } = action.payload;
      const player = state.players[playerId];
      let newIndex = player.weaponIndex + direction;

      if (newIndex < 0) newIndex = WEAPON_ORDER.length - 1;
      if (newIndex >= WEAPON_ORDER.length) newIndex = 0;

      const newWeaponKey = WEAPON_ORDER[newIndex];

      return {
        ...state,
        players: {
          ...state.players,
          [playerId]: {
            ...player,
            weaponIndex: newIndex,
            weaponKey: newWeaponKey,
          },
        },
      };
    }

    case 'FIRE': {
      const { playerId } = action.payload;
      const player = state.players[playerId];
      const weapon = WEAPONS[player.weaponKey];

      // Check if weapon is available
      if (player.inventory[player.weaponKey] <= 0) {
        return state;
      }

      // Calculate velocity (increased for bigger map)
      const angleRad = (player.angle * Math.PI) / 180;
      const speed = (player.power / MAX_POWER) * 20 * weapon.speed;
      const vx = Math.cos(angleRad) * speed * (playerId === 'P1' ? 1 : -1);
      const vy = -Math.sin(angleRad) * speed;

      const newProjectiles = [];

      if (player.weaponKey === 'DUAL') {
        // Fire two missiles with slight angle difference
        const spread = 5;
        for (let i = 0; i < 2; i++) {
          const offset = i === 0 ? -spread : spread;
          const angle2 = player.angle + offset;
          const angleRad2 = (angle2 * Math.PI) / 180;
          const vx2 = Math.cos(angleRad2) * speed * (playerId === 'P1' ? 1 : -1);
          const vy2 = -Math.sin(angleRad2) * speed;

          newProjectiles.push({
            id: projectileIdCounter++,
            x: player.x + PLAYER_WIDTH / 2,
            y: player.y + PLAYER_HEIGHT / 2,
            vx: vx2,
            vy: vy2,
            owner: playerId,
            weaponKey: 'MISSILE', // Treat as missile
            createdAt: Date.now(),
          });
        }
      } else {
        newProjectiles.push({
          id: projectileIdCounter++,
          x: player.x + PLAYER_WIDTH / 2,
          y: player.y + PLAYER_HEIGHT / 2,
          vx,
          vy,
          owner: playerId,
          weaponKey: player.weaponKey,
          createdAt: Date.now(),
        });
      }

      // Decrease inventory
      const newInventory = { ...player.inventory };
      if (newInventory[player.weaponKey] !== Infinity) {
        newInventory[player.weaponKey]--;
      }

      return {
        ...state,
        projectiles: [...state.projectiles, ...newProjectiles],
        players: {
          ...state.players,
          [playerId]: {
            ...player,
            inventory: newInventory,
          },
        },
        turnPhase: 'firing',
      };
    }

    case 'UPDATE_PHYSICS': {
      let newProjectiles = [...state.projectiles];
      let newExplosions = [...state.explosions];
      let newTerrain = [...state.terrain];
      let newPlayers = { ...state.players };
      let gameOver = state.gameOver;
      let winner = state.winner;

      // Update projectiles
      newProjectiles = newProjectiles.map(proj => {
        const weapon = WEAPONS[proj.weaponKey];

        // Apply wind and gravity
        let { vx, vy } = proj;

        if (proj.weaponKey !== 'LASER') {
          vx += state.wind * 0.01;
          vy += GRAVITY;
        }

        let x = proj.x + vx;
        let y = proj.y + vy;

        // Roller: follow terrain
        if (proj.weaponKey === 'ROLLER') {
          const groundY = ARENA_HEIGHT - getTerrainHeightAt(newTerrain, x);
          if (y >= groundY) {
            y = groundY - weapon.radius;
            vy = 0;
            // Roll along ground
            vx = vx > 0 ? Math.abs(vx) : -Math.abs(vx);
          }
        }

        return { ...proj, x, y, vx, vy };
      });

      // Check collisions
      const projectilesToRemove = [];

      newProjectiles.forEach(proj => {
        // Out of bounds
        if (proj.x < 0 || proj.x > ARENA_WIDTH || proj.y > ARENA_HEIGHT) {
          projectilesToRemove.push(proj.id);
          return;
        }

        // Terrain collision
        if (isPointInTerrain(newTerrain, proj.x, proj.y)) {
          const weapon = WEAPONS[proj.weaponKey];

          if (proj.weaponKey === 'TELEPORT') {
            // Teleport current player to this location
            const currentPlayer = state.currentTurn;
            newPlayers[currentPlayer] = {
              ...newPlayers[currentPlayer],
              x: proj.x - PLAYER_WIDTH / 2,
              y: proj.y - PLAYER_HEIGHT,
            };
          } else if (weapon.explosionRadius > 0) {
            // Create explosion
            destroyTerrainCircle(newTerrain, Math.floor(proj.x), Math.floor(proj.y), weapon.explosionRadius);

            newExplosions.push({
              id: explosionIdCounter++,
              x: proj.x,
              y: proj.y,
              radius: weapon.explosionRadius,
              createdAt: Date.now(),
              color: weapon.color,
            });

            // Check damage to players
            Object.keys(newPlayers).forEach(pid => {
              const p = newPlayers[pid];
              const dx = p.x + PLAYER_WIDTH / 2 - proj.x;
              const dy = p.y + PLAYER_HEIGHT / 2 - proj.y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              if (dist < weapon.explosionRadius) {
                const damageFactor = 1 - (dist / weapon.explosionRadius);
                const damage = Math.floor(weapon.damage * damageFactor);
                p.hp = Math.max(0, p.hp - damage);

                if (p.hp === 0 && !gameOver) {
                  gameOver = true;
                  winner = proj.owner;
                }
              }
            });
          }

          projectilesToRemove.push(proj.id);
        }
      });

      // Remove dead projectiles
      newProjectiles = newProjectiles.filter(p => !projectilesToRemove.includes(p.id));

      // Remove old explosions
      newExplosions = newExplosions.filter(e => Date.now() - e.createdAt < 500);

      // Apply gravity to players (falling)
      Object.keys(newPlayers).forEach(pid => {
        const p = newPlayers[pid];
        const groundY = ARENA_HEIGHT - getTerrainHeightAt(newTerrain, p.x + PLAYER_WIDTH / 2);
        const playerBottom = p.y + PLAYER_HEIGHT;

        if (playerBottom < groundY) {
          // Player in air, apply gravity
          p.vy += GRAVITY;
          p.y += p.vy;

          // Check landing
          if (p.y + PLAYER_HEIGHT >= groundY) {
            p.y = groundY - PLAYER_HEIGHT;
            p.vy = 0;
          }
        } else if (playerBottom > groundY) {
          // Terrain destroyed under player, fall
          p.y = groundY - PLAYER_HEIGHT;
          p.vy = 0;
        } else {
          p.vy = 0;
        }
      });

      // Turn switching logic
      let newTurnPhase = state.turnPhase;
      let newCurrentTurn = state.currentTurn;

      if (state.turnPhase === 'firing' && newProjectiles.length === 0 && newExplosions.length === 0) {
        newTurnPhase = 'aiming';
        newCurrentTurn = state.currentTurn === 'P1' ? 'P2' : 'P1';

        // Generate new wind
        const newWind = Math.floor(Math.random() * (WIND_MAX - WIND_MIN + 1)) + WIND_MIN;

        return {
          ...state,
          terrain: newTerrain,
          projectiles: newProjectiles,
          explosions: newExplosions,
          players: newPlayers,
          gameOver,
          winner,
          turnPhase: newTurnPhase,
          currentTurn: newCurrentTurn,
          turnTimeLeft: TURN_TIME_LIMIT,
          wind: newWind,
        };
      }

      return {
        ...state,
        terrain: newTerrain,
        projectiles: newProjectiles,
        explosions: newExplosions,
        players: newPlayers,
        gameOver,
        winner,
        turnPhase: newTurnPhase,
        currentTurn: newCurrentTurn,
      };
    }

    case 'TICK_TIMER': {
      if (state.turnPhase !== 'aiming') return state;

      const newTimeLeft = Math.max(0, state.turnTimeLeft - 1);

      if (newTimeLeft === 0) {
        // Auto-fire with current settings or skip turn
        return gameReducer(state, {
          type: 'FIRE',
          payload: { playerId: state.currentTurn },
        });
      }

      return {
        ...state,
        turnTimeLeft: newTimeLeft,
      };
    }

    case 'RESET_GAME': {
      const newTerrain = generateTerrain();
      flattenArea(newTerrain, p1X, 80);
      flattenArea(newTerrain, p2X, 80);

      return {
        ...initialState,
        terrain: newTerrain,
        players: {
          P1: {
            ...initialState.players.P1,
            y: ARENA_HEIGHT - getTerrainHeightAt(newTerrain, p1X) - PLAYER_HEIGHT,
            inventory: initWeaponInventory(),
          },
          P2: {
            ...initialState.players.P2,
            y: ARENA_HEIGHT - getTerrainHeightAt(newTerrain, p2X) - PLAYER_HEIGHT,
            inventory: initWeaponInventory(),
          },
        },
        wind: Math.floor(Math.random() * (WIND_MAX - WIND_MIN + 1)) + WIND_MIN,
      };
    }

    default:
      return state;
  }
};
