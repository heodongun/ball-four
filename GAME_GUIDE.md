# 🎮 Bouncing Ball Duel - Complete Game Guide

## 🎯 Game Overview

**Bouncing Ball Duel** is a 2-player physics-based fighting game where you control stationary characters that fire projectiles at each other. Use gravity, angles, and power to hit your opponent while avoiding their shots!

## 🏆 Victory Conditions

- Each player starts with **100 HP**
- Deal damage by hitting opponent with projectiles
- **First to reduce opponent's HP to 0 wins!**

## 🎮 Complete Controls Reference

### Player 1 (Left Side - Cyan Color)

| Key | Action | Description |
|-----|--------|-------------|
| `W` | Aim Up | Increase firing angle (max 180°) |
| `S` | Aim Down | Decrease firing angle (min 0°) |
| `Q` | Previous Ammo | Cycle to previous ammunition type |
| `E` | Next Ammo | Cycle to next ammunition type |
| `D` (Hold) | Charge Power | Build up shot power |
| `D` (Release) | Fire | Launch projectile at current angle/power |

### Player 2 (Right Side - Blue Color)

| Key | Action | Description |
|-----|--------|-------------|
| `↑` | Aim Up | Increase firing angle (max 180°) |
| `↓` | Aim Down | Decrease firing angle (min 0°) |
| `[` | Previous Ammo | Cycle to previous ammunition type |
| `]` | Next Ammo | Cycle to next ammunition type |
| `←` (Hold) | Charge Power | Build up shot power |
| `←` (Release) | Fire | Launch projectile at current angle/power |

## 🔫 Ammunition Types

### 1. 🟢 Standard Ball
**Color**: Bright Green (#00ff00)

**Stats**:
- Damage: 10 HP
- Radius: 8 pixels
- Gravity: Normal (1.0x)
- Bounce: Normal (0.8)

**Best For**:
- General purpose shooting
- Learning the physics
- Consistent damage

**Strategy**:
- Reliable and predictable
- Good for testing opponent position
- Safe choice when unsure

---

### 2. 🟡 Scatter Shot
**Color**: Bright Yellow (#ffff00)

**Stats**:
- Damage: 5 HP per ball
- Count: 3 projectiles
- Spread: 15° fan pattern
- Radius: 5 pixels (smaller)
- Gravity: Normal (1.0x)
- Bounce: Normal (0.8)

**Best For**:
- Close-range combat
- Covering multiple angles
- Guaranteed hits on stationary targets

**Strategy**:
- Use when opponent is nearby
- Spread makes dodging harder
- Total potential: 15 damage (3x5)
- Great for pressure and suppression

---

### 3. 🔴 Heavy Ball
**Color**: Bright Red (#ff0000)

**Stats**:
- Damage: 30 HP (!!)
- Radius: 12 pixels (larger)
- Gravity: High (1.5x)
- Bounce: Low (0.5)

**Best For**:
- Devastating single hits
- Punishing stationary opponents
- High-risk, high-reward plays

**Strategy**:
- MASSIVE damage but hard to aim
- Drops faster due to high gravity
- Less bouncy = more predictable
- Use when you have a clear shot
- Can end games in 4 hits!

---

### 4. 🟣 Cluster Bomb
**Color**: Bright Magenta (#ff00ff)

**Stats**:
- Initial Damage: 0
- Fragment Damage: 5 HP each
- Fragment Count: 4
- Detonation: 2 seconds OR first wall hit
- Radius: 10 pixels

**Best For**:
- Area denial
- Delayed damage
- Trick shots around cover

**Strategy**:
- Explodes into 4 fragments
- Fragments spread in all directions
- Great for controlling space
- Use for bank shots off walls
- Total potential: 20 damage (4x5)
- Most complex ammo type

---

## 🎓 Beginner's Tutorial

### Step 1: Understanding the Basics
1. You control a player at the bottom of the screen
2. You CANNOT move - only aim and fire
3. Your opponent is on the opposite side
4. Watch your HP bar (top of screen)

### Step 2: Your First Shot
1. **Aim**: Press `W` to angle upward (P1) or `↑` (P2)
2. **Power**: Hold `D` (P1) or `←` (P2) and watch the power bar fill
3. **Fire**: Release the key when power bar is full
4. **Observe**: Watch the ball arc with gravity

### Step 3: Adjusting Your Aim
- **Too Short?** → Increase angle (press W/↑) OR charge more power
- **Too Long?** → Decrease angle (press S/↓) OR charge less power
- **Too High?** → Lower your angle
- **Hitting Wall?** → Use the bounce! Plan ricochet shots

### Step 4: Switching Ammo
1. Press `Q`/`E` (P1) or `PgUp`/`PgDn` (P2)
2. Watch your HUD show new ammo type
3. Each ammo has different color and behavior
4. Experiment to find your favorite!

## 🧠 Advanced Strategies

### Physics Mastery

**Understanding Gravity**
- All projectiles fall at 0.2 units/frame
- Higher angles = more arc, more distance
- Lower angles = faster, straighter shots

**Using Wall Bounces**
- Balls bounce at 80% energy retention
- Use walls for trick shots
- Bank shots can surprise opponents
- Corner bounces can hit behind cover

**Ball-to-Ball Collision**
- Projectiles can hit each other mid-air!
- Use this defensively to block shots
- Scatter shot can create a "shield"
- Heavy ball can bulldoze through light ones

### Tactical Play

**Opening Strategy**
1. Start with Standard to gauge distance
2. Adjust angle based on where it lands
3. Switch to appropriate ammo
4. Pressure opponent with shots

**Mid-Game**
- If ahead: Use Standard for safe damage
- If behind: Risk Heavy balls for comebacks
- Scatter good for consistent chip damage
- Cluster for area control

**End-Game (Low HP)**
- One Heavy ball can win instantly
- Scatter guarantees some damage
- Don't get desperate - accuracy matters
- Defend with counter-shots

### Ammo Selection Matrix

| Situation | Best Ammo | Reason |
|-----------|-----------|--------|
| Long Range | Standard | Predictable, consistent |
| Close Range | Scatter | Hard to miss, good damage |
| Opponent Low HP | Heavy | One-shot potential |
| Behind in HP | Heavy | Need big damage fast |
| Ahead in HP | Standard | Safe, reliable |
| Learning | Standard | Simplest to master |
| Area Control | Cluster | Denies space |

## 💡 Pro Tips

### Aiming Tips
1. **Lead Your Shots**: If opponent moves patterns, predict position
2. **High Arcs**: Better for long distance, harder to intercept
3. **Low Shots**: Faster but easier to see coming
4. **45° Angle**: Usually good starting point for medium range

### Power Tips
1. **Max Power ≠ Always Best**: Sometimes less power is more accurate
2. **Experiment**: Try different power levels at same angle
3. **Muscle Memory**: Learn common angle/power combos
4. **Watch Indicator**: Aim line shows direction, not full trajectory

### Defensive Tips
1. **Shoot Enemy Balls**: Counter-shots can save you
2. **Anticipate**: Watch opponent's aim line
3. **Scattered Defense**: Fire Scatter at incoming Heavy ball
4. **Time Your Shots**: Fire when opponent fires for mutual destruction

### Advanced Techniques

**The Counter-Shot**
- When opponent fires, immediately fire at their ball
- Causes mid-air collision, negating both shots
- Especially effective against Heavy balls

**The Wall Trap**
- Bounce Cluster bombs off walls near opponent
- Explodes into fragments that hit from multiple angles
- Hard to predict and avoid

**The Pressure Game**
- Fire rapidly with Standard balls
- Forces opponent to defend instead of attack
- Creates psychological pressure

**The Fake-Out**
- Charge power, but release early
- Opponent may prepare for long-range shot
- Your short shot arrives unexpectedly

## 🎯 Skill Progression

### Beginner (0-10 games)
- **Goal**: Hit opponent at least once
- **Focus**: Understanding physics and controls
- **Ammo**: Stick to Standard
- **Success**: Landing any shot

### Intermediate (10-50 games)
- **Goal**: Win 30% of games
- **Focus**: Ammo variety and strategy
- **Ammo**: All types, situation-dependent
- **Success**: Intentional bank shots

### Advanced (50+ games)
- **Goal**: Win 60%+ of games
- **Focus**: Advanced techniques
- **Ammo**: Optimal selection every time
- **Success**: Counter-shots and predictions

### Expert (100+ games)
- **Goal**: Dominate consistently
- **Focus**: Mind games and adaptation
- **Ammo**: Unpredictable variety
- **Success**: No-hit victories

## 📊 Stats to Track

**Personal Records**
- Fastest victory (time)
- Highest damage single shot
- Most HP remaining at victory
- Longest shot distance
- Best accuracy (shots/hits ratio)

**Playstyle Analysis**
- Favorite ammo type (most used)
- Win rate by ammo type
- Average HP at victory
- Most common winning angle

## 🏅 Challenge Modes (Self-Imposed)

### Ammo Challenges
- **Standard Only**: Win using only Standard balls
- **No Heavy**: Win without using Heavy ball
- **Cluster Master**: Win using only Cluster bombs
- **Scatter Specialist**: Win using only Scatter shot

### Skill Challenges
- **Perfect Victory**: Win without taking damage
- **Speed Run**: Win in under 60 seconds
- **Artillery**: Only use angles above 60°
- **Direct Fire**: Only use angles below 30°

### Crazy Challenges
- **Ricochet Required**: Every winning shot must bounce
- **Minimum Power**: Never charge past 50% power
- **One Shot**: Win with exactly one shot
- **Backwards**: Win firing away from opponent (bank shots only)

## ❓ FAQ

**Q: Can I move my character?**
A: No, players are stationary. Only aim, power, and ammo can be controlled.

**Q: What's the maximum power?**
A: Maximum power is 15. Hold charge key until bar is full.

**Q: Do balls disappear?**
A: Yes, after 30 seconds or hitting a player.

**Q: Can I shoot myself?**
A: No, your own balls won't hurt you.

**Q: What happens if we both die?**
A: Last hit determines winner. Simultaneous hits favor the shot fired first.

**Q: Can I pause the game?**
A: Not currently. Plan your shots quickly!

**Q: Best starting ammo?**
A: Standard. It's balanced and helps you learn.

**Q: How do I get better?**
A: Practice! Each ammo type has unique physics. Experiment!

---

## 🎊 Have Fun!

Remember: This is a game about physics, strategy, and outsmarting your opponent. Don't get frustrated - every miss teaches you something about the trajectory system. Experiment with all ammo types, try crazy bank shots, and most importantly, **have fun**! 🎮✨

Good luck, and may the best physicist win! 🏆
