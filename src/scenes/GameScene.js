import Phaser from 'phaser';

const WORLD_WIDTH = 2400;
const WORLD_HEIGHT = 1800;
const TILE_SIZE = 32;
const PLAYER_SPEED = 160;

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  create() {
    // World bounds
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    // Build the world
    this.createBackground();
    this.createObstacles();
    this.createPlayer();
    this.setupCamera();
    this.setupInput();
    this.createHUD();

    this.lastDirection = 'down';
  }

  // ── World ──────────────────────────────────────────────────

  createBackground() {
    // Base grass layer
    const bg = this.add.tileSprite(0, 0, WORLD_WIDTH, WORLD_HEIGHT, 'grass-tile');
    bg.setOrigin(0, 0);
    bg.setDepth(-10);

    // Dirt path from center going east (a simple road)
    const pathY = WORLD_HEIGHT / 2;
    for (let x = 200; x < WORLD_WIDTH - 200; x += TILE_SIZE) {
      const pathTile = this.add.image(x, pathY, 'dirt-tile');
      pathTile.setDepth(-9);
      // Add a second row for wider path
      const pathTile2 = this.add.image(x, pathY + TILE_SIZE, 'dirt-tile');
      pathTile2.setDepth(-9);
    }

    // Crossroad going north-south at center
    const pathX = WORLD_WIDTH / 2;
    for (let y = 200; y < WORLD_HEIGHT - 200; y += TILE_SIZE) {
      const pathTile = this.add.image(pathX, y, 'dirt-tile');
      pathTile.setDepth(-9);
      const pathTile2 = this.add.image(pathX + TILE_SIZE, y, 'dirt-tile');
      pathTile2.setDepth(-9);
    }
  }

  createObstacles() {
    this.obstacles = this.physics.add.staticGroup();

    // Border of pine trees around the entire world
    for (let x = 16; x < WORLD_WIDTH; x += 40) {
      this.placePineTree(x, 24);
      this.placePineTree(x, WORLD_HEIGHT - 16);
    }
    for (let y = 48; y < WORLD_HEIGHT - 32; y += 40) {
      this.placePineTree(16, y);
      this.placePineTree(WORLD_WIDTH - 16, y);
    }

    // Scattered trees and rocks (avoid center starting area and paths)
    const centerX = WORLD_WIDTH / 2;
    const centerY = WORLD_HEIGHT / 2;
    const rng = new Phaser.Math.RandomDataGenerator(['galadria']);

    for (let i = 0; i < 60; i++) {
      const x = rng.between(80, WORLD_WIDTH - 80);
      const y = rng.between(80, WORLD_HEIGHT - 80);

      // Skip if too close to starting area
      const dx = x - centerX;
      const dy = y - centerY;
      if (Math.abs(dx) < 150 && Math.abs(dy) < 150) continue;

      // Skip if on the dirt paths
      if (Math.abs(y - centerY) < 48 && x > 200 && x < WORLD_WIDTH - 200) continue;
      if (Math.abs(x - centerX) < 48 && y > 200 && y < WORLD_HEIGHT - 200) continue;

      if (rng.frac() > 0.35) {
        this.placeTree(x, y);
      } else {
        this.placeRock(x, y);
      }
    }

    // A few clusters of trees for forested areas
    this.createTreeCluster(400, 400, 8, rng);
    this.createTreeCluster(1800, 300, 6, rng);
    this.createTreeCluster(500, 1400, 7, rng);
    this.createTreeCluster(2000, 1300, 9, rng);
    this.createTreeCluster(1000, 200, 5, rng);
  }

  createTreeCluster(cx, cy, count, rng) {
    for (let i = 0; i < count; i++) {
      const x = cx + rng.between(-120, 120);
      const y = cy + rng.between(-100, 100);
      if (x < 60 || x > WORLD_WIDTH - 60 || y < 60 || y > WORLD_HEIGHT - 60) continue;
      this.placeTree(x, y);
    }
  }

  placeTree(x, y) {
    const tree = this.obstacles.create(x, y, 'tree');
    tree.setDepth(y + 24); // Depth sorting: trees in front overlap player
    tree.body.setSize(12, 10);
    tree.body.setOffset(10, 38); // Collision only on trunk base
  }

  placePineTree(x, y) {
    const tree = this.obstacles.create(x, y, 'pine-tree');
    tree.setDepth(y + 24);
    tree.body.setSize(14, 10);
    tree.body.setOffset(9, 38);
  }

  placeRock(x, y) {
    const rock = this.obstacles.create(x, y, 'rock');
    rock.setDepth(y);
    rock.body.setSize(24, 14);
    rock.body.setOffset(4, 14);
  }

  // ── Player ─────────────────────────────────────────────────

  createPlayer() {
    const startX = WORLD_WIDTH / 2;
    const startY = WORLD_HEIGHT / 2;

    this.player = this.physics.add.sprite(startX, startY, 'tilli-down-1');
    this.player.setCollideWorldBounds(true);

    // Physics body smaller than sprite (just the feet area)
    this.player.body.setSize(20, 16);
    this.player.body.setOffset(14, 48);

    this.player.setDepth(10);

    // Collide with obstacles
    this.physics.add.collider(this.player, this.obstacles);
  }

  // ── Camera ─────────────────────────────────────────────────

  setupCamera() {
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setDeadzone(40, 40);
  }

  // ── Input ──────────────────────────────────────────────────

  setupInput() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = {
      up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };
  }

  // ── HUD ────────────────────────────────────────────────────

  createHUD() {
    const style = {
      fontFamily: 'monospace',
      fontSize: '14px',
      color: '#cccccc',
      backgroundColor: '#00000088',
      padding: { x: 8, y: 4 }
    };

    this.controlsText = this.add.text(10, 10, 'Arrow Keys / WASD to move', style);
    this.controlsText.setScrollFactor(0);
    this.controlsText.setDepth(1000);

    // Fade out after 4 seconds
    this.time.delayedCall(4000, () => {
      this.tweens.add({
        targets: this.controlsText,
        alpha: 0,
        duration: 1000
      });
    });
  }

  // ── Update Loop ────────────────────────────────────────────

  update() {
    if (!this.player || !this.player.body) return;

    const left = this.cursors.left.isDown || this.wasd.left.isDown;
    const right = this.cursors.right.isDown || this.wasd.right.isDown;
    const up = this.cursors.up.isDown || this.wasd.up.isDown;
    const down = this.cursors.down.isDown || this.wasd.down.isDown;

    let vx = 0;
    let vy = 0;

    if (left) vx -= 1;
    if (right) vx += 1;
    if (up) vy -= 1;
    if (down) vy += 1;

    // Normalize diagonal movement so it's not faster
    if (vx !== 0 && vy !== 0) {
      vx *= 0.707;
      vy *= 0.707;
    }

    this.player.setVelocity(vx * PLAYER_SPEED, vy * PLAYER_SPEED);

    // Update depth for proper tree overlap
    this.player.setDepth(this.player.y);

    // Animation
    const moving = vx !== 0 || vy !== 0;

    if (moving) {
      // Determine facing direction (vertical takes priority for RPG feel)
      if (vy < 0) {
        this.player.play('tilli-walk-up', true);
        this.player.flipX = false;
        this.lastDirection = 'up';
      } else if (vy > 0) {
        this.player.play('tilli-walk-down', true);
        this.player.flipX = false;
        this.lastDirection = 'down';
      } else if (vx < 0) {
        this.player.play('tilli-walk-left', true);
        this.player.flipX = true;  // Mirror right frames for left walk
        this.lastDirection = 'left';
      } else if (vx > 0) {
        this.player.play('tilli-walk-right', true);
        this.player.flipX = false;
        this.lastDirection = 'right';
      }
    } else {
      // Stop animation and show idle frame
      this.player.stop();

      switch (this.lastDirection) {
        case 'up':
          this.player.setTexture('tilli-up-1');
          this.player.flipX = false;
          break;
        case 'left':
          this.player.setTexture('tilli-left-0');
          this.player.flipX = false;
          break;
        case 'right':
          this.player.setTexture('tilli-right-0');
          this.player.flipX = false;
          break;
        case 'down':
        default:
          this.player.setTexture('tilli-down-1');
          this.player.flipX = false;
          break;
      }
    }
  }
}
