import Phaser from 'phaser';
import { W, OY, C, text } from '../config.js';
import { background } from '../ui/background.js';
import { button, slideIn } from '../ui/Button.js';
import { enter, leave } from '../ui/transition.js';
import { getBest } from '../systems/Storage.js';
import { audio } from '../systems/audio.js';

export default class GameOverScene extends Phaser.Scene {
  constructor() { super('GameOver'); }

  create({ score, coins, record, level, time }) {
    this.bg = background(this);
    enter(this);
    audio.gameOver();
    const put = (y, value, size, color) => this.add.text(W / 2, OY + y, value, text(size, color)).setOrigin(0.5);
    const title = put(120, 'Game over', 64, '#ff3da6').setShadow(0, 0, '#ff3da6', 24, true, true);
    this.tweens.add({ targets: title, scale: { from: 2, to: 1 }, alpha: { from: 0, to: 1 }, duration: 450, ease: 'Back.out' });

    this.add.rectangle(W / 2, OY + 335, 360, 300, 0x120a30, 0.92).setStrokeStyle(3, C.purple);
    put(220, 'Score', 20, '#b9a8ff');
    const total = put(270, '0', 64, '#2ef2ff');
    this.tweens.addCounter({ from: 0, to: score, duration: 900, ease: 'Cubic.out', onUpdate: t => total.setText(Math.round(t.getValue())) });
    [['Time', `${time}s`], ['Coins', coins], ['Level', level]].forEach(([name, value], i) => {
      put(345, name, 18, '#b9a8ff').x = 120 + i * 120;
      put(378, value, 30).x = 120 + i * 120;
    });
    put(445, record ? 'New high score!' : `High score ${getBest()}`, 26, '#ffd447');
    if (record) {
      this.add.particles(W / 2, OY + 445, 'spark', {
        speed: { min: 60, max: 240 }, lifespan: 900, scale: { start: 0.6, end: 0 }, tint: [C.gold, C.cyan, C.pink], blendMode: 'ADD', emitting: false
      }).explode(70);
    }

    const restart = () => leave(this, () => this.scene.start('Game'));
    const menu = () => leave(this, () => this.scene.start('Menu'));
    slideIn(this, [button(this, W / 2, OY + 565, 'Play again', restart), button(this, W / 2, OY + 650, 'Main menu', menu)]);
    this.input.keyboard.on('keydown-ENTER', restart);
    this.input.keyboard.on('keydown-SPACE', restart);
  }

  update(_, delta) { this.bg.scroll(delta * 0.02); }
}
