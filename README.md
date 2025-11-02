# Bouncing Ball Duel 🎮

A 2D physics-based fighting game built with React and custom physics engine.

## Features

### Core Gameplay
- **2-Player Local Multiplayer**: Battle against a friend on the same keyboard
- **Physics-Based Combat**: Custom gravity, collision, and projectile physics
- **Health System**: Each player starts with 100 HP
- **Victory Condition**: Reduce opponent's HP to 0 to win

### Ammo System
1. **Standard Ball** (Green)
   - Damage: 10 HP
   - Basic projectile with standard physics

2. **Scatter Shot** (Yellow)
   - Damage: 5 HP per ball
   - Fires 3 projectiles in a fan pattern

3. **Heavy Ball** (Red)
   - Damage: 30 HP
   - Larger, slower, affected more by gravity
   - Less bouncy for more control

4. **Cluster Bomb** (Magenta)
   - Damage: 5 HP per fragment
   - Explodes into 4 fragments after 2 seconds or wall collision

### Visual Effects
- **Particle Effects**: Explosion particles on wall and player collisions
- **Screen Shake**: Arena shakes when players take damage
- **Neon Retro Style**: Cyan and neon color scheme with glow effects
- **CRT Scanline Effect**: Retro screen overlay

### Advanced Physics
- **Ball-to-Ball Collision**: Projectiles can collide and bounce off each other
- **Energy Loss**: Balls lose energy with each bounce
- **Gravity System**: Realistic parabolic trajectories
- **Wall Bouncing**: Balls bounce off arena walls

## Controls

### Player 1 (Left)
- `W` / `S`: Adjust aim angle up/down
- `Q` / `E`: Change ammo type
- `D`: Hold to charge power, release to fire

### Player 2 (Right)
- `↑` / `↓`: Adjust aim angle up/down
- `[` / `]`: Change ammo type
- `←` (Left Arrow): Hold to charge power, release to fire

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Technical Details

### Built With
- **React 18**: Modern React with Hooks
- **Vite**: Fast build tool and dev server
- **CSS Modules**: Scoped component styling

### Architecture
- **useReducer**: Centralized game state management
- **requestAnimationFrame**: 60 FPS game loop
- **Custom Physics Engine**: No external physics libraries
- **Component-Based**: Modular and maintainable code structure

### Key Components
- `GameArena`: Main game loop and input handling
- `Player`: Player rendering with HUD and aim line
- `Ball`: Projectile rendering
- `Particle`: Collision particle effects

### Physics Implementation
- Gravity: 0.2 units per frame
- Wall bounce dampening: 80% energy retention
- Collision detection: Circle-to-circle and circle-to-rectangle
- Velocity-based projectile motion

## Game Tips

1. **Aim High**: Account for gravity when aiming at distant targets
2. **Power Management**: Longer charge = more power and range
3. **Ammo Strategy**:
   - Use Scatter for close range suppression
   - Use Heavy for high damage single shots
   - Use Cluster for area denial
   - Use Standard for balanced gameplay
4. **Wall Bouncing**: Use walls to create trick shots
5. **Ball Collisions**: Projectiles can block each other

## Credits

Developed as a demonstration of React-based game development without external game engines.

## License

MIT License
