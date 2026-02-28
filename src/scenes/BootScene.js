import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    // ──────────────────────────────────────────────────────────
    // TO USE YOUR REAL SPRITES:
    // 1. Save your PNGs into public/assets/sprites/
    // 2. Uncomment the lines below
    // 3. Comment out this.generateCharacterTextures() in create()
    // ──────────────────────────────────────────────────────────
    // Down (front-facing) - 3 frames
    // this.load.image('tilli-down-0', 'assets/sprites/tilli-front-1.png');
    // this.load.image('tilli-down-1', 'assets/sprites/tilli-front-2.png');
    // this.load.image('tilli-down-2', 'assets/sprites/tilli-front-3.png');
    //
    // Up (back-facing) - 3 frames
    // this.load.image('tilli-up-0', 'assets/sprites/tilli-back-1.png');
    // this.load.image('tilli-up-1', 'assets/sprites/tilli-back-2.png');
    // this.load.image('tilli-up-2', 'assets/sprites/tilli-back-3.png');
    //
    // Right (side-facing) - 2 frames
    // this.load.image('tilli-right-0', 'assets/sprites/tilli-right-1.png');
    // this.load.image('tilli-right-1', 'assets/sprites/tilli-right-2.png');
    //
    // Left (side-facing) - 1 frame (walk animation mirrors right frames)
    // this.load.image('tilli-left-0', 'assets/sprites/tilli-left-1.png');
  }

  create() {
    this.generateWorldTextures();
    this.generateCharacterTextures(); // Remove this line when using real sprites
    this.createAnimations();
    this.scene.start('Game');
  }

  generateWorldTextures() {
    // Grass tile (32x32)
    const grass = this.make.graphics({ add: false });
    grass.fillStyle(0x4a7c3f);
    grass.fillRect(0, 0, 32, 32);
    grass.fillStyle(0x3d6b35);
    grass.fillRect(5, 10, 2, 2);
    grass.fillRect(22, 5, 2, 2);
    grass.fillRect(14, 26, 2, 2);
    grass.fillRect(28, 18, 2, 2);
    grass.fillStyle(0x5a8c4f);
    grass.fillRect(10, 3, 2, 2);
    grass.fillRect(0, 20, 2, 2);
    grass.fillRect(18, 14, 1, 3);
    grass.generateTexture('grass-tile', 32, 32);
    grass.destroy();

    // Dirt tile (32x32)
    const dirt = this.make.graphics({ add: false });
    dirt.fillStyle(0x8B7355);
    dirt.fillRect(0, 0, 32, 32);
    dirt.fillStyle(0x7a6348);
    dirt.fillRect(4, 8, 3, 2);
    dirt.fillRect(20, 22, 2, 3);
    dirt.fillStyle(0x9c845f);
    dirt.fillRect(12, 4, 2, 2);
    dirt.fillRect(26, 16, 2, 2);
    dirt.generateTexture('dirt-tile', 32, 32);
    dirt.destroy();

    // Rock obstacle (32x32)
    const rock = this.make.graphics({ add: false });
    rock.fillStyle(0x6e6e6e);
    rock.fillEllipse(16, 22, 28, 20);
    rock.fillStyle(0x888888);
    rock.fillEllipse(14, 20, 22, 16);
    rock.fillStyle(0x9a9a9a);
    rock.fillEllipse(12, 18, 10, 8);
    rock.generateTexture('rock', 32, 32);
    rock.destroy();

    // Tree (32x48)
    const tree = this.make.graphics({ add: false });
    tree.fillStyle(0x6B4226);
    tree.fillRect(12, 30, 8, 18);
    tree.fillStyle(0x7a4e2e);
    tree.fillRect(14, 32, 4, 14);
    tree.fillStyle(0x1a6b1a);
    tree.fillCircle(16, 22, 14);
    tree.fillStyle(0x228B22);
    tree.fillCircle(14, 20, 11);
    tree.fillStyle(0x2da32d);
    tree.fillCircle(18, 18, 8);
    tree.generateTexture('tree', 32, 48);
    tree.destroy();

    // Dense tree for borders (32x48)
    const pineTree = this.make.graphics({ add: false });
    pineTree.fillStyle(0x5a3a1a);
    pineTree.fillRect(13, 34, 6, 14);
    pineTree.fillStyle(0x0d4d0d);
    pineTree.fillTriangle(16, 4, 2, 36, 30, 36);
    pineTree.fillStyle(0x166016);
    pineTree.fillTriangle(16, 8, 5, 32, 27, 32);
    pineTree.fillStyle(0x1f7a1f);
    pineTree.fillTriangle(16, 12, 8, 28, 24, 28);
    pineTree.generateTexture('pine-tree', 32, 48);
    pineTree.destroy();
  }

  generateCharacterTextures() {
    // Generate placeholder character sprites (48x64)
    // Tillicamon: green cloak, blonde hair, brown boots, sword

    // --- FRONT-FACING FRAMES (walking down) - 3 frames ---
    for (let i = 0; i < 3; i++) {
      const g = this.make.graphics({ add: false });

      // Cloak
      g.fillStyle(0x4a6741);
      g.fillRect(8, 22, 32, 26);
      g.fillTriangle(8, 22, 4, 48, 8, 48);
      g.fillTriangle(40, 22, 44, 48, 40, 48);

      // Body/tunic
      g.fillStyle(0x8B7355);
      g.fillRect(14, 24, 20, 20);

      // Belt
      g.fillStyle(0x5C4033);
      g.fillRect(12, 40, 24, 3);
      g.fillStyle(0xB8860B);
      g.fillRect(22, 40, 4, 3);

      // Head
      g.fillStyle(0xD2A679);
      g.fillCircle(24, 14, 10);

      // Hair
      g.fillStyle(0xC9A84C);
      g.fillRect(14, 4, 20, 10);
      g.fillRect(12, 6, 24, 6);
      g.fillRect(14, 2, 18, 6);

      // Eyes
      g.fillStyle(0x2E5E3F);
      g.fillRect(18, 13, 3, 3);
      g.fillRect(27, 13, 3, 3);

      // Mouth
      g.fillStyle(0xA0755A);
      g.fillRect(22, 19, 4, 1);

      // Legs
      g.fillStyle(0x6B5B4A);
      if (i === 0) {
        g.fillRect(14, 48, 8, 12);
        g.fillRect(26, 46, 8, 10);
      } else if (i === 1) {
        g.fillRect(15, 46, 8, 12);
        g.fillRect(25, 46, 8, 12);
      } else {
        g.fillRect(14, 46, 8, 10);
        g.fillRect(26, 48, 8, 12);
      }

      // Boots
      g.fillStyle(0x3D2B1F);
      if (i === 0) {
        g.fillRect(12, 58, 12, 6);
        g.fillRect(25, 54, 10, 5);
      } else if (i === 1) {
        g.fillRect(14, 56, 10, 6);
        g.fillRect(24, 56, 10, 6);
      } else {
        g.fillRect(13, 54, 10, 5);
        g.fillRect(24, 58, 12, 6);
      }

      g.generateTexture(`tilli-down-${i}`, 48, 64);
      g.destroy();
    }

    // --- BACK-FACING FRAMES (walking up) - 3 frames ---
    for (let i = 0; i < 3; i++) {
      const g = this.make.graphics({ add: false });

      // Cloak (covers most of back)
      g.fillStyle(0x4a6741);
      g.fillRect(6, 20, 36, 28);
      g.fillTriangle(6, 20, 2, 48, 6, 48);
      g.fillTriangle(42, 20, 46, 48, 42, 48);

      // Cloak collar
      g.fillStyle(0x3d5a36);
      g.fillRect(10, 20, 28, 4);

      // Head (blonde hair from back)
      g.fillStyle(0xC9A84C);
      g.fillCircle(24, 13, 10);
      g.fillRect(16, 14, 16, 6);

      // Staff/weapon on back
      g.fillStyle(0x6B4226);
      g.fillRect(32, 8, 3, 38);
      g.fillStyle(0x888888);
      g.fillRect(31, 6, 5, 4);

      // Legs
      g.fillStyle(0x6B5B4A);
      if (i === 0) {
        g.fillRect(14, 48, 8, 12);
        g.fillRect(26, 46, 8, 10);
      } else if (i === 1) {
        g.fillRect(15, 46, 8, 12);
        g.fillRect(25, 46, 8, 12);
      } else {
        g.fillRect(14, 46, 8, 10);
        g.fillRect(26, 48, 8, 12);
      }

      // Boots
      g.fillStyle(0x3D2B1F);
      if (i === 0) {
        g.fillRect(12, 58, 12, 6);
        g.fillRect(25, 54, 10, 5);
      } else if (i === 1) {
        g.fillRect(14, 56, 10, 6);
        g.fillRect(24, 56, 10, 6);
      } else {
        g.fillRect(13, 54, 10, 5);
        g.fillRect(24, 58, 12, 6);
      }

      g.generateTexture(`tilli-up-${i}`, 48, 64);
      g.destroy();
    }

    // --- RIGHT-FACING FRAMES - 2 frames ---
    for (let i = 0; i < 2; i++) {
      const g = this.make.graphics({ add: false });

      // Cloak (side view, flowing behind)
      g.fillStyle(0x4a6741);
      g.fillRect(8, 20, 24, 28);
      g.fillTriangle(8, 48, 4, 48, 8, 24); // trailing edge

      // Body (side view)
      g.fillStyle(0x8B7355);
      g.fillRect(16, 22, 14, 22);

      // Belt
      g.fillStyle(0x5C4033);
      g.fillRect(14, 40, 18, 3);
      g.fillStyle(0xB8860B);
      g.fillRect(24, 40, 3, 3);

      // Head (side profile)
      g.fillStyle(0xD2A679);
      g.fillCircle(24, 14, 10);

      // Hair (side, flowing back)
      g.fillStyle(0xC9A84C);
      g.fillRect(14, 4, 14, 12);
      g.fillRect(10, 6, 8, 8);

      // Eye
      g.fillStyle(0x2E5E3F);
      g.fillRect(28, 13, 3, 3);

      // Sword at side
      g.fillStyle(0xA0A0A0);
      g.fillRect(34, 16, 3, 30);
      g.fillStyle(0x8B6914);
      g.fillRect(33, 14, 5, 4); // hilt

      // Legs
      g.fillStyle(0x6B5B4A);
      if (i === 0) {
        // Idle
        g.fillRect(16, 46, 8, 14);
        g.fillRect(24, 46, 8, 14);
      } else {
        // Walking stride
        g.fillRect(12, 48, 8, 12);
        g.fillRect(26, 46, 8, 14);
      }

      // Boots
      g.fillStyle(0x3D2B1F);
      if (i === 0) {
        g.fillRect(14, 58, 12, 6);
        g.fillRect(22, 58, 12, 6);
      } else {
        g.fillRect(10, 58, 12, 5);
        g.fillRect(24, 58, 12, 6);
      }

      g.generateTexture(`tilli-right-${i}`, 48, 64);
      g.destroy();
    }

    // --- LEFT-FACING FRAME - 1 frame (idle) ---
    // Walk animation will mirror the right frames via flipX
    {
      const g = this.make.graphics({ add: false });

      // Cloak (side view, flowing behind - mirrored)
      g.fillStyle(0x4a6741);
      g.fillRect(16, 20, 24, 28);
      g.fillTriangle(40, 48, 44, 48, 40, 24);

      // Body
      g.fillStyle(0x8B7355);
      g.fillRect(18, 22, 14, 22);

      // Belt
      g.fillStyle(0x5C4033);
      g.fillRect(16, 40, 18, 3);
      g.fillStyle(0xB8860B);
      g.fillRect(21, 40, 3, 3);

      // Head (side profile, facing left)
      g.fillStyle(0xD2A679);
      g.fillCircle(24, 14, 10);

      // Hair (flowing right)
      g.fillStyle(0xC9A84C);
      g.fillRect(20, 4, 14, 12);
      g.fillRect(30, 6, 8, 8);

      // Eye
      g.fillStyle(0x2E5E3F);
      g.fillRect(17, 13, 3, 3);

      // Sword at side
      g.fillStyle(0xA0A0A0);
      g.fillRect(11, 16, 3, 30);
      g.fillStyle(0x8B6914);
      g.fillRect(10, 14, 5, 4);

      // Legs
      g.fillStyle(0x6B5B4A);
      g.fillRect(16, 46, 8, 14);
      g.fillRect(24, 46, 8, 14);

      // Boots
      g.fillStyle(0x3D2B1F);
      g.fillRect(14, 58, 12, 6);
      g.fillRect(22, 58, 12, 6);

      g.generateTexture('tilli-left-0', 48, 64);
      g.destroy();
    }
  }

  createAnimations() {
    // Walk down (front) - 3 frames: left-step, neutral, right-step, neutral
    this.anims.create({
      key: 'tilli-walk-down',
      frames: [
        { key: 'tilli-down-0' },
        { key: 'tilli-down-1' },
        { key: 'tilli-down-2' },
        { key: 'tilli-down-1' },
      ],
      frameRate: 6,
      repeat: -1
    });

    // Walk up (back) - 3 frames: same pattern
    this.anims.create({
      key: 'tilli-walk-up',
      frames: [
        { key: 'tilli-up-0' },
        { key: 'tilli-up-1' },
        { key: 'tilli-up-2' },
        { key: 'tilli-up-1' },
      ],
      frameRate: 6,
      repeat: -1
    });

    // Walk right - 2 frames
    this.anims.create({
      key: 'tilli-walk-right',
      frames: [
        { key: 'tilli-right-0' },
        { key: 'tilli-right-1' },
      ],
      frameRate: 6,
      repeat: -1
    });

    // Walk left - uses right frames (flipX handles mirroring in GameScene)
    this.anims.create({
      key: 'tilli-walk-left',
      frames: [
        { key: 'tilli-right-0' },
        { key: 'tilli-right-1' },
      ],
      frameRate: 6,
      repeat: -1
    });
  }
}
