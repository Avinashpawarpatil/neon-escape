import Phaser from 'phaser';
import { W, C } from '../config.js';

export default class Spawner {
  constructor(scene) {
    this.scene = scene;
    this.obstacles = scene.physics.add.group();
    this.coins = scene.physics.add.group();
    this.wait = 600;
    this.coinWait = 1200;
  }

  update(delta, { speed, delay }) {
    this.wait -= delta;
    this.coinWait -= delta;
    if (this.wait <= 0) {
      this.wait = delay;
      const saw = Math.random() < 0.4;
      const scale = Phaser.Math.FloatBetween(0.8, 1.3);
      const o = this.obstacles.create(Phaser.Math.Between(40, W - 40), -50, saw ? 'saw' : 'obstacle').setScale(scale);
      o.body.setCircle(23, 7, 7);
      o.setVelocity(Phaser.Math.Between(-40, 40), speed)
        .setAngularVelocity(saw ? 420 : Phaser.Math.Between(-150, 150));
      this.scene.tweens.add(saw
        ? { targets: o, alpha: 0.65, yoyo: true, repeat: -1, duration: 130 }
        : { targets: o, scale: scale * 1.12, yoyo: true, repeat: -1, duration: 260, ease: 'Sine.inOut' });
    }
    if (this.coinWait <= 0) {
      this.coinWait = 1100;
      const c = this.coins.create(Phaser.Math.Between(30, W - 30), -30, 'coin');
      c.setVelocityY(speed * 0.8);
      this.scene.tweens.add({ targets: c, scaleX: 0.3, yoyo: true, repeat: -1, duration: 300 });
    }
    for (const group of [this.obstacles, this.coins]) {
      for (const item of [...group.getChildren()]) {
        if (item.y > this.scene.scale.height + 60) this.remove(item);
      }
    }
  }

  // Visual-only: ring and flying coin after a pickup.
  collectEffect(x, y) {
    const { add, tweens } = this.scene;
    const ring = add.image(x, y, 'ring').setTint(C.gold).setScale(0.4).setDepth(8);
    tweens.add({ targets: ring, scale: 1.6, alpha: 0, duration: 350, onComplete: () => ring.destroy() });
    const coin = add.image(x, y, 'coin').setDepth(15);
    tweens.add({ targets: coin, x: 40, y: 54, scale: 0.4, angle: 360, duration: 450, ease: 'Cubic.in', onComplete: () => coin.destroy() });
    const bonus = add.text(x, y, '+50', { fontSize: '24px', fontStyle: 'bold', color: '#ffd447' }).setOrigin(0.5).setDepth(9);
    tweens.add({ targets: bonus, y: y - 60, alpha: 0, duration: 650, onComplete: () => bonus.destroy() });
  }

  remove(item) {
    this.scene.tweens.killTweensOf(item);
    item.destroy();
  }
}
