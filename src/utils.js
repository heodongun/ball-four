import { AMMO_TYPES } from './constants';

// Generate unique ID
export const generateId = () => `${Date.now()}-${Math.random()}`;

// Check collision between two circles
export const checkCircleCollision = (obj1, obj2) => {
  const dx = obj1.x - obj2.x;
  const dy = obj1.y - obj2.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance < obj1.radius + obj2.radius;
};

// Calculate angle in radians from degrees
export const degToRad = (degrees) => (degrees * Math.PI) / 180;

// Create ball object
export const createBall = (x, y, angle, power, ammoType, owner) => {
  const ammo = AMMO_TYPES[ammoType];
  const rad = degToRad(angle);

  return {
    id: generateId(),
    x,
    y,
    vx: Math.cos(rad) * power,
    vy: -Math.sin(rad) * power,
    radius: ammo.radius,
    type: ammoType,
    owner,
    color: ammo.color,
    gravity: ammo.gravity,
    bounce: ammo.bounce,
    damage: ammo.damage,
    createdAt: Date.now(),
    hasCollided: false,
  };
};

// Create scatter shots
export const createScatterShot = (x, y, angle, power, owner) => {
  const ammo = AMMO_TYPES.SCATTER;
  const balls = [];

  for (let i = -1; i <= 1; i++) {
    const newAngle = angle + (i * ammo.spread);
    balls.push(createBall(x, y, newAngle, power, 'SCATTER', owner));
  }

  return balls;
};

// Create cluster fragments
export const createClusterFragments = (ball) => {
  const fragments = [];
  const ammo = AMMO_TYPES.CLUSTER;

  for (let i = 0; i < ammo.clusterCount; i++) {
    const angle = (360 / ammo.clusterCount) * i;
    const rad = degToRad(angle);
    const speed = 5;

    fragments.push({
      id: generateId(),
      x: ball.x,
      y: ball.y,
      vx: Math.cos(rad) * speed,
      vy: Math.sin(rad) * speed,
      radius: 5,
      type: 'CLUSTER_FRAGMENT',
      owner: ball.owner,
      color: ball.color,
      gravity: 1,
      bounce: 0.8,
      damage: ammo.damage,
      createdAt: Date.now(),
      hasCollided: false,
    });
  }

  return fragments;
};

// Handle ball-to-ball collision with velocity exchange
export const handleBallCollision = (ball1, ball2) => {
  const dx = ball2.x - ball1.x;
  const dy = ball2.y - ball1.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance === 0) return;

  // Normalize collision vector
  const nx = dx / distance;
  const ny = dy / distance;

  // Relative velocity
  const dvx = ball2.vx - ball1.vx;
  const dvy = ball2.vy - ball1.vy;

  // Relative velocity in collision normal direction
  const dvn = dvx * nx + dvy * ny;

  // Do not resolve if velocities are separating
  if (dvn > 0) return;

  // Apply collision impulse
  const impulse = 2 * dvn / 2; // Assuming equal mass

  ball1.vx += impulse * nx;
  ball1.vy += impulse * ny;
  ball2.vx -= impulse * nx;
  ball2.vy -= impulse * ny;

  // Separate overlapping balls
  const overlap = ball1.radius + ball2.radius - distance;
  const separationX = (overlap / 2) * nx;
  const separationY = (overlap / 2) * ny;

  ball1.x -= separationX;
  ball1.y -= separationY;
  ball2.x += separationX;
  ball2.y += separationY;
};
