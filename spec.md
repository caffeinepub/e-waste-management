# Racing Moto Web Game

## Current State
New project — no existing code. The user wants a web-based motorcycle racing game inspired by Racing Moto (com.droidhen.game.racingmoto), with more bike types and levels than the original.

## Requested Changes (Diff)

### Add
- Full 2D endless-lane motorcycle racing game using Canvas API
- Top-down/side-scrolling perspective with player bike dodging oncoming traffic
- Multiple bike types (at least 6): Standard, Sport, Cruiser, Superbike, Monster, Ghost Racer — each with different speed, acceleration, and handling stats
- Multiple levels/environments (at least 5): City, Desert, Bridge, Forest, Night City, Mountain Highway — each with unique background colors, traffic density, and speed progression
- Traffic vehicles (cars, trucks, buses) spawning from the top, driving downward
- Score system: distance-based score with speed multiplier
- Bike unlock system: bikes unlock at certain score milestones
- Level progression: levels unlock as player achieves higher scores
- Lives/health system: player starts with 3 lives, loses one on collision
- Tilt-simulation with left/right arrow keys and touch support (left/right swipe)
- Tap/Space to accelerate, release to decelerate
- Smooth lane-changing animations
- HUD: score, speed, boost multiplier, current bike, current level, lives
- Bike selection screen before game start
- High score persistence using backend
- Game over screen with best score display

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store high scores and unlocked bikes per user (anonymous session support)
2. Frontend Game Engine:
   - Canvas-based renderer with requestAnimationFrame loop
   - Road/lane system with scrolling background illusion
   - Player bike sprite drawn with canvas shapes
   - Traffic vehicle spawner with increasing density per level
   - Collision detection (AABB)
   - Input: keyboard (arrows + space), touch (swipe + tap)
3. UI Screens:
   - Title/home screen with play button and bike selector
   - In-game HUD overlay
   - Pause screen
   - Game over / level complete screen
4. Bike data: define 6 bikes with name, max speed, acceleration, handling, unlock score
5. Level data: define 5+ levels with environment name, background, traffic density, speed cap, unlock score
