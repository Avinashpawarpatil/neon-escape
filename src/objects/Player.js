import Phaser from 'phaser';
import { W, H, C } from '../config.js';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene) {
    super(scene, W / 2, H - 140, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setDepth(5).setCollideWorldBounds(true);
    this.body.setCircle(18, 10, 10);
    this.trail = scene.add.particles(0, 0, 'spark', {
      follow: this, followOffset: { y: 24 }, speedY: { min: 90, max: 200 }, speedX: { min: -20, max: 20 },
      lifespan: 400, scale: { start: 0.7, end: 0 }, tint: [C.cyan, C.blue, C.purple], blendMode: 'ADD', frequency: 20
    }).setDepth(4);
    this.clock = 0;
    this.keys = scene.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT');
    this.last = null;
    this.lean = 0;
    scene.input.on('pointerdown', p => { this.last = { id: p.id, x: p.x, y: p.y }; });
    scene.input.on('pointerup', () => { this.last = null; });
    // Relative drag, so a finger never has to cover the ship.
    scene.input.on('pointermove', p => {
      if (!p.isDown || this.last?.id !== p.id) return;
      const dx = p.x - this.last.x;
      this.x = Phaser.Math.Clamp(this.x + dx * 1.25, 28, W - 28);
      this.y = Phaser.Math.Clamp(this.y + (p.y - this.last.y) * 1.25, 28, H - 28);
      this.lean = Phaser.Math.Clamp(dx * 40, -390, 390);
      this.last = { id: p.id, x: p.x, y: p.y };
    });
  }

  move(dt) {
    const k = this.keys;
    const x = (k.RIGHT.isDown || k.D.isDown) - (k.LEFT.isDown || k.A.isDown);
    const y = (k.DOWN.isDown || k.S.isDown) - (k.UP.isDown || k.W.isDown);
    const v = new Phaser.Math.Vector2(x, y).normalize().scale(390);
    this.setVelocity(Phaser.Math.Linear(this.body.velocity.x, v.x, 0.3), Phaser.Math.Linear(this.body.velocity.y, v.y, 0.3));
    // Bank into turns and breathe while idle.
    this.lean *= 0.85;
    const tilt = Phaser.Math.Clamp(this.body.velocity.x + this.lean, -390, 390) / 390;
    this.clock += dt;
    const pulse = Math.sin(this.clock / 160) * 0.035;
    this.setAngle(Phaser.Math.Linear(this.angle, tilt * 18, 0.2));
    this.setScale(1 - Math.abs(tilt) * 0.14 + pulse, 1 - pulse);
  }
}
