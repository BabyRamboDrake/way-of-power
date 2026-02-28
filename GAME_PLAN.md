# The Way of Power - Development Plan

## Game Overview
- **Title**: The Way of Power
- **Genre**: Top-down 2D RPG with turn-based combat
- **Setting**: Galadria - a medieval fantasy land with cities, dungeons, mountains
- **Protagonist**: Tillicamon - escaped military conscript, age 24, starts with nothing
- **Tone**: Dark fantasy (Game of Thrones meets The Witcher)
- **Platform**: Web browser (HTML5 / Phaser 3)
- **Art Style**: Pixel art / sprite sheets (provided by user)

## Tillicamon's Story
- Parents killed by foreign invaders when young
- Raised by his aunt until age 9
- Taken by invaders to serve in their military at age 9
- Spent 15 years as a soldier/killer, stationed across Galadria
- Escapes the military at age 24 - this is where the game begins
- Starts with nothing - no weapons, no armor, no allies

## Tech Stack
- **Engine**: Phaser 3 (JavaScript game framework)
- **Maps**: Tiled map editor format (JSON) - tile-based world maps
- **Build**: Vite (fast dev server + bundler)
- **Language**: JavaScript (ES6+)

---

## PHASE 1: Foundation (Core Engine)
> Get a character walking around a tile map

### Tasks:
1. Project setup (Phaser 3 + Vite)
2. Game configuration (screen size, scaling, pixel-perfect rendering)
3. Tile map loading and rendering (Tiled JSON format)
4. Player character sprite loading (4-directional walk animation)
5. Grid-based or free movement (4 directions)
6. Camera following player
7. Collision detection with map tiles (walls, water, obstacles)
8. Layer system (ground, objects, above-player)

### Deliverable:
Tillicamon walks around a test map with proper collisions and camera.

### Required Assets:
- Player sprite sheet (walk animations: up/down/left/right)
- Tileset image (ground tiles, walls, trees, etc.)
- A test map (we can create a simple one in code first)

---

## PHASE 2: World Interaction
> NPCs, objects, and map transitions

### Tasks:
1. NPC placement on maps (from Tiled object layers)
2. NPC idle/walk animations
3. Interaction system (press key near NPC/object to interact)
4. Dialogue box UI (text box at bottom of screen, typewriter text)
5. Dialogue sequences (multi-page conversations)
6. Interactive objects (chests, signs, doors)
7. Map transitions (walk to edge/door → load new map)
8. Fade-in/fade-out transitions between maps

### Deliverable:
Walk between maps, talk to NPCs, open chests, read signs.

### Required Assets:
- NPC sprite sheets
- Dialogue box background (9-slice or full image)
- Font or use pixel font
- Chest/door/sign sprites
- Additional tile maps

---

## PHASE 3: Combat System
> Turn-based battle screen (the core of the game)

### Tasks:
1. Random encounter system (or visible enemies on map)
2. Battle transition effect (screen flash/swirl into battle)
3. Battle scene layout:
   - Enemy sprite(s) on top half
   - Player stats panel (HP/MP bars)
   - Command menu: Attack / Magic / Items / Flee
4. Turn order system (speed-based)
5. Physical attack with damage calculation
6. Enemy AI (attack patterns, weaknesses)
7. HP/MP management
8. Victory screen (EXP gained, items dropped)
9. Defeat screen (game over)
10. Multiple enemies in one battle
11. Battle animations (attack effects, hit effects)

### Damage Formula:
```
Base Damage = (ATK * 2) - DEF
Variance = Base * random(0.9 to 1.1)
Critical = 2x damage (based on luck stat)
Elemental = multiplier based on weakness/resistance
```

### Deliverable:
Walk into encounter → battle screen → fight enemies → win/lose → return to map.

### Required Assets:
- Enemy sprites (front-facing battle poses)
- Battle background images (forest, cave, mountain, etc.)
- Attack/hit effect animations
- Battle UI elements (HP/MP bars, menu box)

---

## PHASE 4: Character Progression
> Stats, levels, equipment, magic

### Tasks:
1. **Stats System**:
   - HP, MP, STR, DEF, AGI, INT, LCK
   - Level-up stat growth
   - Experience curve
2. **Leveling System**:
   - EXP from battles
   - Level-up notification
   - New skills learned at certain levels
3. **Equipment System**:
   - Slots: Weapon, Armor, Shield, Helmet, Accessory
   - Equipment affects stats
   - Equipment comparison in menus
4. **Inventory System**:
   - Consumables (potions, antidotes, etc.)
   - Key items (quest items)
   - Item limit or unlimited bag
5. **Magic System**:
   - Spell list (offensive, defensive, utility)
   - MP costs
   - Elemental types (Fire, Ice, Lightning, Shadow, Holy)
   - Learn spells through levels or finding spell scrolls
6. **Shops**:
   - Buy/sell interface
   - Different shops in different towns
   - Currency system (Gold)

### Magic Categories:
- **Destruction**: Fire, Ice, Lightning damage spells
- **Shadow**: Dark magic, debuffs, drain life
- **Restoration**: Healing, cure status effects
- **War Magic**: Buffs (increase ATK/DEF/AGI)
- **Forbidden Arts**: Powerful late-game magic with high costs

### Deliverable:
Full RPG progression loop - fight → earn EXP/Gold → level up → buy gear → fight stronger enemies.

### Required Assets:
- Equipment icons (swords, shields, armor, etc.)
- Spell effect animations
- Shop background/NPC
- Menu UI elements
- Item icons

---

## PHASE 5: Story & Quests
> Tillicamon's journey through Galadria

### Tasks:
1. **Main Quest System**:
   - Quest log tracking current objective
   - Story flags (track what has happened)
   - Quest triggers (enter area, talk to NPC, defeat boss)
2. **Cutscene System**:
   - Character portraits in dialogue
   - Camera pans and zooms for dramatic moments
   - Simple scripted movement (NPCs walk, things happen)
3. **Story Chapters** (initial outline):
   - **Chapter 1: Escape** - Tillicamon escapes the military, alone with nothing
   - **Chapter 2: Survival** - Find shelter, first weapon, learn to survive
   - **Chapter 3: The Road** - Travel across Galadria, discover what happened to homeland
   - **Chapter 4: Allies** - Meet companions, build trust
   - **Chapter 5: Rising Threat** - The invaders' true purpose revealed
   - **Chapter 6+**: Escalating conflict toward finale
4. **Side Quests**:
   - Help NPCs for rewards
   - Optional dungeons
   - Bounty hunts (kill specific monsters)

### Deliverable:
Playable story from escape through first major chapter with quest tracking.

### Required Assets:
- Character portrait images (for dialogue)
- Story-specific maps (military camp, escape route, first town)
- Boss enemy sprites
- Cutscene-specific sprites or effects

---

## PHASE 6: World Building
> Flesh out Galadria with content

### Tasks:
1. **Regions of Galadria**:
   - Starting region (wilderness after escape)
   - First town/village
   - Forest/mountain areas
   - Dungeon (cave, ruins, or fortress)
   - Capital city
2. **Enemy Variety**:
   - Region-specific enemies (wolves in forest, bandits on roads, etc.)
   - Boss enemies for dungeons
   - Enemy stat scaling by region
3. **Dungeon Design**:
   - Maze-like layouts with puzzles
   - Locked doors / keys
   - Treasure rooms
   - Boss at the end
4. **World Map** (optional):
   - Overworld map for fast travel between regions
   - Unlock locations as you discover them

### Deliverable:
Multiple regions to explore with varied enemies, a full dungeon, and interconnected maps.

### Required Assets:
- Tilesets for each region type (forest, cave, mountain, town, castle)
- Enemy sprites per region
- Dungeon-specific tiles (switches, locked doors, traps)

---

## PHASE 7: Polish & Menus
> Make it feel like a complete game

### Tasks:
1. **Title Screen**: New Game / Continue
2. **Pause Menu**: Status, Equipment, Items, Magic, Save, Quit
3. **Save/Load System**: Save to browser localStorage
4. **Sound Effects**: Footsteps, sword swings, spell effects, menu sounds
5. **Music**: Background music per area and battle music
6. **Status Effects**: Poison, Burn, Freeze, Stun, etc.
7. **Game Over / Continue**: Death handling
8. **Minimap** (optional)
9. **Screen transitions and polish**
10. **Balance**: Tune difficulty curve, economy, stat growth

### Deliverable:
A polished, complete game experience from title screen to end of available content.

### Required Assets:
- Title screen artwork
- Music tracks (can use royalty-free initially)
- Sound effects
- Status effect icons

---

## Development Order Summary

| Phase | Focus | Depends On |
|-------|-------|------------|
| 1 | Foundation - Walking around | Nothing |
| 2 | World Interaction - NPCs, dialogue | Phase 1 |
| 3 | Combat System - Battles | Phase 1 |
| 4 | Character Progression - RPG systems | Phase 3 |
| 5 | Story & Quests - Content | Phase 2 + 4 |
| 6 | World Building - More content | Phase 5 |
| 7 | Polish - Final touches | All phases |

## Asset Requirements Summary

To get started with Phase 1, we need at minimum:
1. **Player sprite sheet** - Tillicamon walking in 4 directions (typically 3-4 frames per direction, 32x32 or 16x16 pixels)
2. **Tileset** - Ground, walls, trees, water (standard RPG tileset, any size tiles like 16x16 or 32x32)
3. Everything else can use placeholders until you provide final art

## Getting Started
We begin with **Phase 1** as soon as you're ready. I'll set up the project structure, configure Phaser 3, and build the core movement system. You can provide a player sprite sheet and tileset, or I can set up placeholder graphics so we can start coding immediately and swap in your art later.
