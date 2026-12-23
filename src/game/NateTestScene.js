import Phaser from 'phaser';

// Nate's regular overworld walking cycles are in the upper-left atlas block.
// The large 4x3 block at the bottom is a fishing animation and must not be used.
const nateSheet = new URL('../../Overworld/Nate.png', import.meta.url).href;
const FRAME_W = 33;
const FRAME_H = 33;
const STRIP_X = 0;
const STRIP_Y = 0;

export class NateTestScene extends Phaser.Scene {
  constructor() {
    super('NateTest');
  }

  preload() {
    this.load.image('nate-source', nateSheet);
  }

  create() {
    const worldW = 640;
    const worldH = 480;

    // Extract the 3-frame walk cycles from the upper-left 3-column block.
    const source = this.textures.get('nate-source').getSourceImage();
    const texture = this.textures.createCanvas('nate-clean', FRAME_W * 3, FRAME_H * 4);
    const ctx = texture.getContext();
    ctx.drawImage(source, STRIP_X, STRIP_Y, FRAME_W * 3, FRAME_H * 4,
      0, 0, FRAME_W * 3, FRAME_H * 4);

    const pixels = ctx.getImageData(0, 0, FRAME_W * 3, FRAME_H * 4);
    const data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      const magenta = data[i] > 220 && data[i + 1] < 45 && data[i + 2] > 220;
      const green = data[i] < 45 && data[i + 1] > 220 && data[i + 2] < 45;
      if (magenta || green) data[i + 3] = 0;
    }
    ctx.putImageData(pixels, 0, 0);

    const directions = { up: 0, down: 1, left: 2, right: 3 };
    for (const [direction, row] of Object.entries(directions)) {
      const frames = [];
      for (const col of [0, 1, 2, 1]) {
        const name = `${direction}${frames.length}`;
        texture.add(name, 0, col * FRAME_W, row * FRAME_H, FRAME_W, FRAME_H);
        frames.push({ key: 'nate-clean', frame: name });
      }
      this.anims.create({
        key: `nate-${direction}`,
        frames,
        frameRate: 8,
        repeat: -1
      });
    }
    texture.refresh();

    // Coastal test map. Keep the Graphics object alive so the terrain renders.
    const g = this.add.graphics().setDepth(0);
    g.fillStyle(0x287f9e).fillRect(0, 0, worldW, worldH);
    g.fillStyle(0xe8d29a).fillRect(0, 0, worldW, 112);
    g.fillStyle(0x78b96c).fillRect(0, 112, worldW, worldH - 112);

    for (let y = 18; y < 100; y += 28) {
      for (let x = 12; x < worldW; x += 86) {
        g.fillStyle(0x83d0d0, 0.8).fillRect(x, y, 24, 3);
      }
    }

    g.fillStyle(0xd7bd83).fillRect(0, 166, worldW, 42);
    g.fillStyle(0xc49b67).fillRect(486, 54, 54, 122);
    g.fillStyle(0x8a6548).fillRect(486, 54, 54, 8);
    g.fillStyle(0x8a6548).fillRect(486, 82, 54, 5);
    g.fillStyle(0x8a6548).fillRect(486, 110, 54, 5);
    g.fillStyle(0x8a6548).fillRect(486, 138, 54, 5);

    this.drawHouse(100, 270, 0xb85e4c);
    this.drawHouse(390, 292, 0xd6a34f);
    this.drawTree(65, 370);
    this.drawTree(570, 280);
    this.drawTree(300, 390);

    this.player = this.add.sprite(300, 245, 'nate-clean', 'down0')
      .setDepth(20)
      .setScale(1);
    this.facing = 'down';

    this.physics.world.setBounds(12, 12, worldW - 24, worldH - 24);
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);
    this.player.body.setSize(18, 12).setOffset(7, 18);

    this.cameras.main.setBounds(0, 0, worldW, worldH);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(1.5);

    this.cursors = this.input.keyboard.createCursorKeys();

    this.add.text(12, 12, 'ASTERA  /  NATE MOVEMENT TEST', {
      fontFamily: 'monospace',
      fontSize: '10px',
      color: '#ffffff',
      backgroundColor: '#17394dcc',
      padding: { x: 7, y: 5 }
    }).setScrollFactor(0).setDepth(100);

    this.add.text(12, 286, 'ARROW KEYS  -  MOVE', {
      fontFamily: 'monospace',
      fontSize: '9px',
      color: '#ffffff',
      backgroundColor: '#17394dcc',
      padding: { x: 6, y: 4 }
    }).setScrollFactor(0).setDepth(100);
  }

  drawHouse(x, y, roof) {
    const g = this.add.graphics().setDepth(5);
    g.fillStyle(0x51483e).fillRect(x + 5, y + 24, 76, 48);
    g.fillStyle(0xe9d9b8).fillRect(x + 10, y + 30, 66, 40);
    g.fillStyle(roof).fillTriangle(x, y + 30, x + 43, y, x + 86, y + 30);
    g.fillStyle(0x6b4d3a).fillRect(x + 36, y + 47, 16, 23);
    g.fillStyle(0x9bd5df).fillRect(x + 16, y + 39, 13, 12);
    g.fillStyle(0x9bd5df).fillRect(x + 57, y + 39, 13, 12);
  }

  drawTree(x, y) {
    const g = this.add.graphics().setDepth(8);
    g.fillStyle(0x76533a).fillRect(x - 5, y + 14, 10, 24);
    g.fillStyle(0x347b4b).fillCircle(x, y, 22);
    g.fillStyle(0x5aa65c).fillCircle(x - 8, y - 7, 10);
  }

  update() {
    const body = this.player.body;
    const speed = 105;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown) vx = -1;
    else if (this.cursors.right.isDown) vx = 1;
    if (this.cursors.up.isDown) vy = -1;
    else if (this.cursors.down.isDown) vy = 1;

    const moving = vx !== 0 || vy !== 0;
    if (moving) {
      const length = Math.hypot(vx, vy);
      body.setVelocity((vx / length) * speed, (vy / length) * speed);
      if (Math.abs(vx) > Math.abs(vy)) this.facing = vx < 0 ? 'left' : 'right';
      else this.facing = vy < 0 ? 'up' : 'down';

      this.player.setFlipX(this.facing === 'right');
      const animation = this.facing === 'right' ? 'nate-left' : `nate-${this.facing}`;
      this.player.play(animation, true);
    } else {
      body.setVelocity(0, 0);
      this.player.anims.stop();
      const idle = this.facing === 'right' ? 'left0' : `${this.facing}0`;
      this.player.setFrame(idle);
      this.player.setFlipX(this.facing === 'right');
    }
  }
}
