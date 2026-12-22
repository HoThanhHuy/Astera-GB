import Phaser from 'phaser';

const TILE = 16;
const MAP_W = 60;
const MAP_H = 40;

export class NewarkScene extends Phaser.Scene {
  constructor() {
    super('Newark');
  }

  create() {
    this.drawTown();

    this.player = this.add.rectangle(30 * TILE, 25 * TILE, 10, 12, 0x294a76)
      .setDepth(20);
    this.add.rectangle(this.player.x, this.player.y - 8, 8, 5, 0xe9c69b)
      .setDepth(21);

    this.cameras.main.setBounds(0, 0, MAP_W * TILE, MAP_H * TILE);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(2);

    this.keys = this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT');
    this.add.text(12, 12, 'NEWARK  /  ASTERA', {
      fontFamily: 'monospace', fontSize: '9px', color: '#ffffff',
      backgroundColor: '#17394dcc', padding: { x: 5, y: 4 }
    }).setScrollFactor(0).setDepth(100);
  }

  drawTown() {
    const g = this.add.graphics();
    // Ocean base and sandy shoreline.
    g.fillStyle(0x398da9).fillRect(0, 0, MAP_W * TILE, MAP_H * TILE);
    g.fillStyle(0xe8d39a).fillRect(0, 0, MAP_W * TILE, 8 * TILE);
    g.fillStyle(0x79b96c).fillRect(0, 8 * TILE, MAP_W * TILE, 32 * TILE);

    // Water bands and small wave highlights.
    for (let y = 1; y < 7; y += 2) {
      for (let x = 2; x < MAP_W - 2; x += 5) {
        g.fillStyle(0x75c5ca, 0.8).fillRect(x * TILE, y * TILE, 2 * TILE, 2);
      }
    }

    // Coastal road and town paths.
    g.fillStyle(0xd8bd83).fillRect(0, 13 * TILE, MAP_W * TILE, 4 * TILE);
    g.fillStyle(0xd8bd83).fillRect(26 * TILE, 13 * TILE, 5 * TILE, 27 * TILE);
    g.fillStyle(0xead5a4).fillRect(0, 14 * TILE, MAP_W * TILE, 1);

    // Grass patches.
    for (let i = 0; i < 90; i++) {
      const x = Phaser.Math.Between(1, MAP_W - 2) * TILE;
      const y = Phaser.Math.Between(19, MAP_H - 2) * TILE;
      g.fillStyle(i % 2 ? 0x559d5d : 0x91c66b).fillRect(x, y, 3, 2);
    }

    this.drawHouse(8, 22, 0xb85e4c);
    this.drawHouse(17, 27, 0xd6a34f);
    this.drawHouse(39, 23, 0x9b6db0);
    this.drawHouse(47, 29, 0xd06e55);
    this.drawResearchCentre(34, 12);

    // Pier reaching into the sea.
    g.fillStyle(0x8b6547).fillRect(49 * TILE, 4 * TILE, 3 * TILE, 9 * TILE);
    g.fillStyle(0xb98a5b).fillRect(49 * TILE, 4 * TILE, 3 * TILE, 1 * TILE);
    g.destroy();
  }

  drawHouse(tx, ty, roofColor) {
    const x = tx * TILE, y = ty * TILE;
    const g = this.add.graphics();
    g.fillStyle(0x5a5145).fillRect(x + 2, y + 10, 44, 28);
    g.fillStyle(0xe8d7b2).fillRect(x + 5, y + 13, 38, 24);
    g.fillStyle(roofColor).fillTriangle(x, y + 13, x + 24, y, x + 48, y + 13);
    g.fillStyle(0xf1d7a1).fillRect(x + 20, y + 23, 9, 14);
    g.fillStyle(0x5a5145).fillRect(x + 23, y + 29, 2, 2);
    g.fillStyle(0x8ed0d4).fillRect(x + 8, y + 18, 8, 7);
    g.fillStyle(0x8ed0d4).fillRect(x + 32, y + 18, 8, 7);
    g.destroy();
  }

  drawResearchCentre(tx, ty) {
    const x = tx * TILE, y = ty * TILE;
    const g = this.add.graphics();
    g.fillStyle(0x52616b).fillRect(x + 2, y + 12, 76, 38);
    g.fillStyle(0xe9e5d5).fillRect(x + 5, y + 15, 70, 33);
    g.fillStyle(0x397d9a).fillRect(x, y + 10, 80, 9);
    g.fillStyle(0x9bd4df).fillRect(x + 10, y + 23, 14, 12);
    g.fillStyle(0x9bd4df).fillRect(x + 56, y + 23, 14, 12);
    g.fillStyle(0x477b8c).fillRect(x + 33, y + 29, 12, 19);
    g.fillStyle(0xffffff).fillRect(x + 30, y + 4, 20, 5);
    g.destroy();
    this.add.text(x + 40, y - 5, 'RESEARCH', {
      fontFamily: 'monospace', fontSize: '7px', color: '#17394a',
      backgroundColor: '#f4f0dc', padding: { x: 2, y: 1 }
    }).setOrigin(0.5, 1).setDepth(10);
  }

  update() {
    const speed = 100;
    let vx = 0, vy = 0;
    if (this.keys.A.isDown || this.keys.LEFT.isDown) vx -= 1;
    if (this.keys.D.isDown || this.keys.RIGHT.isDown) vx += 1;
    if (this.keys.W.isDown || this.keys.UP.isDown) vy -= 1;
    if (this.keys.S.isDown || this.keys.DOWN.isDown) vy += 1;
    const length = Math.hypot(vx, vy) || 1;
    this.player.x += (vx / length) * speed * this.game.loop.delta / 1000;
    this.player.y += (vy / length) * speed * this.game.loop.delta / 1000;
    this.player.x = Phaser.Math.Clamp(this.player.x, 8, MAP_W * TILE - 8);
    this.player.y = Phaser.Math.Clamp(this.player.y, 8, MAP_H * TILE - 8);
  }
}