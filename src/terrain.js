// Terrain generation and management
import { ARENA_WIDTH, ARENA_HEIGHT } from './constants';

export function generateTerrain() {
  const terrain = new Array(ARENA_WIDTH).fill(0);

  // Generate random heights with smoothing
  const segments = 30; // More segments for larger map
  const segmentWidth = ARENA_WIDTH / segments;
  const heights = [];

  for (let i = 0; i <= segments; i++) {
    heights.push(Math.random() * 300 + 200); // 200-500 height for bigger map
  }

  // Interpolate between heights
  for (let x = 0; x < ARENA_WIDTH; x++) {
    const segment = Math.floor(x / segmentWidth);
    const nextSegment = Math.min(segment + 1, segments);
    const t = (x % segmentWidth) / segmentWidth;

    // Smooth interpolation
    const height1 = heights[segment];
    const height2 = heights[nextSegment];
    terrain[x] = Math.floor(height1 + (height2 - height1) * t);
  }

  return terrain;
}

export function flattenArea(terrain, centerX, width) {
  const halfWidth = Math.floor(width / 2);
  const startX = Math.max(0, centerX - halfWidth);
  const endX = Math.min(ARENA_WIDTH - 1, centerX + halfWidth);
  const avgHeight = terrain[centerX];

  for (let x = startX; x <= endX; x++) {
    terrain[x] = avgHeight;
  }
}

export function destroyTerrainCircle(terrain, centerX, centerY, radius) {
  const radiusSq = radius * radius;

  for (let x = Math.max(0, centerX - radius); x < Math.min(ARENA_WIDTH, centerX + radius); x++) {
    for (let y = Math.max(0, centerY - radius); y < Math.min(ARENA_HEIGHT, centerY + radius); y++) {
      const dx = x - centerX;
      const dy = y - centerY;
      const distSq = dx * dx + dy * dy;

      if (distSq <= radiusSq) {
        // Lower the terrain at this x position if explosion reaches it
        const groundY = ARENA_HEIGHT - terrain[x];
        if (y >= groundY) {
          const newHeight = Math.max(0, terrain[x] - (radius - Math.sqrt(distSq)));
          terrain[x] = newHeight;
        }
      }
    }
  }
}

export function getTerrainHeightAt(terrain, x) {
  if (x < 0 || x >= ARENA_WIDTH) return 0;
  return terrain[Math.floor(x)];
}

export function isPointInTerrain(terrain, x, y) {
  if (x < 0 || x >= ARENA_WIDTH || y < 0 || y >= ARENA_HEIGHT) return false;
  const groundY = ARENA_HEIGHT - getTerrainHeightAt(terrain, x);
  return y >= groundY;
}
