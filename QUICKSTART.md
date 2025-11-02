# Quick Start Guide

## 🚀 Get Started in 30 Seconds

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start the game
npm run dev
```

The game will open at `http://localhost:5173`

## 🎮 How to Play

### Game Goal
Reduce your opponent's HP from 100 to 0 by hitting them with projectiles.

### Quick Controls Reference

**Player 1 (Left Side - Cyan)**
- `W` / `S` → Aim Up/Down
- `Q` / `E` → Switch Ammo
- Hold `D` → Charge Power
- Release `D` → Fire!

**Player 2 (Right Side - Blue)**
- `↑` / `↓` → Aim Up/Down
- `[` / `]` → Switch Ammo
- Hold `←` → Charge Power
- Release `←` → Fire!

### Ammo Types (Cycle with Q/E or [ / ])

1. **🟢 Standard** - Basic balanced shot (10 damage)
2. **🟡 Scatter** - 3 projectiles in fan pattern (5 damage each)
3. **🔴 Heavy** - Slow, powerful, less bounce (30 damage)
4. **🟣 Cluster** - Explodes into 4 fragments (5 damage each)

## 💡 Pro Tips

- **Charge longer** for more power and distance
- **Aim high** to account for gravity drop
- **Use walls** for trick shots and bank shots
- **Scatter Shot** is great for close range
- **Heavy Ball** is devastating but hard to aim
- **Cluster Bomb** creates area denial after explosion

## 🎯 Strategy Guide

### Early Game
- Use Standard balls to test your aim
- Learn the gravity arc for different power levels
- Practice banking shots off walls

### Mid Game
- Switch to Scatter for aggressive pressure
- Use Heavy balls for punishing stationary opponents
- Cluster bombs for area control

### End Game
- If opponent is low HP, any hit wins
- Scatter shot for guaranteed damage
- Don't overthink - aim and fire!

## 🛠️ Troubleshooting

**Game won't start?**
```bash
rm -rf node_modules
npm install
npm run dev
```

**Controls not working?**
- Make sure game window has focus (click on it)
- Check if another application is capturing keys

**Performance issues?**
- Close other browser tabs
- Try a different browser (Chrome recommended)

## 📁 Project Structure

```
ball/
├── src/
│   ├── components/       # React components
│   │   ├── GameArena.jsx   # Main game loop
│   │   ├── Player.jsx      # Player rendering
│   │   ├── Ball.jsx        # Projectile rendering
│   │   └── Particle.jsx    # Visual effects
│   ├── constants.js      # Game configuration
│   ├── gameReducer.js    # State management
│   ├── utils.js          # Physics helpers
│   └── main.jsx          # Entry point
├── package.json
└── vite.config.js
```

## 🎨 Customization Ideas

Want to tweak the game? Edit these files:

- **Game Balance**: `src/constants.js`
- **Visual Style**: `src/components/*.module.css`
- **Physics**: `src/gameReducer.js` and `src/utils.js`
- **Controls**: `src/components/GameArena.jsx`

Have fun! 🎮
