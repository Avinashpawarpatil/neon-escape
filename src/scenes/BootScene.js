import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  preload() {
    for (const [key, size] of [['player', 56], ['obstacle', 60], ['saw', 60], ['coin', 34]]) {
      this.load.svg(key, `assets/${key}.svg`, { width: size, height: size });
    }
  }

  create() {
    const g = this.make.graphics({ add: false });
    g.fillStyle(0xffffff).fillCircle(8, 8, 8).generateTexture('spark', 16, 16);
    g.clear().lineStyle(4, 0xffffff).strokeCircle(32, 32, 28).generateTexture('ring', 64, 64);
    g.clear().lineStyle(1, 0x9d4dff, 0.25).strokeRect(0, 0, 60, 60).generateTexture('grid', 60, 60);
    g.clear().fillStyle(0xffffff);
    for (let i = 0; i < 24; i++) g.fillCircle((i * 97) % 256, (i * 61) % 256, i % 5 ? 1 : 2);
    g.generateTexture('stars', 256, 256);
    g.clear().fillStyle(0x2ef2ff).fillRect(40, 20, 2, 34).fillRect(190, 180, 2, 50).fillRect(120, 310, 2, 24);
    g.generateTexture('streaks', 256, 384);
    g.destroy();
    this.scene.start('Menu');
  }
}
