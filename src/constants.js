// Game Arena
export const ARENA_WIDTH = 1400;
export const ARENA_HEIGHT = 800;

// Player (Tank)
export const PLAYER_WIDTH = 20;
export const PLAYER_HEIGHT = 20;
export const PLAYER_START_HP = 100;

// Physics
export const GRAVITY = 0.3;
export const WIND_MIN = -10;
export const WIND_MAX = 10;

// Weapons
export const WEAPONS = {
  MISSILE: {
    name: 'Missile',
    damage: 25,
    explosionRadius: 35,
    color: '#ff0000',
    count: Infinity,
    speed: 1.2,
    radius: 5,
  },
  DUAL: {
    name: 'Dual',
    damage: 20,
    explosionRadius: 30,
    color: '#ff6600',
    count: 5,
    speed: 1.2,
    radius: 5,
  },
  LASER: {
    name: 'Laser',
    damage: 35,
    explosionRadius: 0,
    color: '#00ffff',
    count: 2,
    speed: 20,
    radius: 4,
  },
  ROLLER: {
    name: 'Roller',
    damage: 20,
    explosionRadius: 30,
    color: '#00ff00',
    count: 3,
    speed: 0.7,
    radius: 7,
  },
  DIGGER: {
    name: 'Digger',
    damage: 15,
    explosionRadius: 50,
    color: '#ffff00',
    count: 2,
    speed: 1.2,
    radius: 6,
  },
  TELEPORT: {
    name: 'Teleport',
    damage: 0,
    explosionRadius: 0,
    color: '#ff00ff',
    count: 1,
    speed: 8,
    radius: 5,
  },
};

export const WEAPON_ORDER = ['MISSILE', 'DUAL', 'LASER', 'ROLLER', 'DIGGER', 'TELEPORT'];

// Turn
export const TURN_TIME_LIMIT = 30; // seconds
export const ANGLE_STEP = 2;
export const POWER_STEP = 2;
export const MAX_POWER = 100;
export const CHARGE_RATE = 2;
