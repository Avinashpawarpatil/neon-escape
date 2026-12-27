import Phaser from 'phaser';
import { W, OY, C, text } from '../config.js';
import { background } from '../ui/background.js';
import { button, slideIn } from '../ui/Button.js';
import { enter, leave } from '../ui/transition.js';
import { getBest } from '../systems/Storage.js';
import { audio } from '../systems/audio.js';

export default class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }

  create() {
    this.bg = background(this);
    enter(this);
    const title = (dx, color) => this.add.text(W / 2 + dx, OY + 170, 'NEON\nESCAPE', { ...text(82, color), align: 'center' }).setOrigin(0.5);
    const ghost = title(5, '#ff3da6').setAlpha(0.7);
    title(0, '#2ef2ff').setShadow(0, 0, '#9d4dff', 28, true, true);
    this.tweens.add({ targets: ghost, x: W / 2 - 5, yoyo: true, repeat: -1, duration: 1600, ease: 'Sine.inOut' });

    const ring = this.add.image(W / 2, OY + 360, 'ring').setScale(1.8).setTint(C.purple);
    this.tweens.add({ targets: ring, scale: 2.1, alpha: 0.2, yoyo: true, repeat: -1, duration: 1100 });
    const ship = this.add.image(W / 2, OY + 360, 'player').setScale(1.4);
    this.tweens.add({ targets: ship, y: ship.y - 12, angle: { from: -6, to: 6 }, yoyo: true, repeat: -1, duration: 900, ease: 'Sine.inOut' });
    this.add.particles(W / 2, OY + 395, 'spark', {
      speedY: { min: 40, max: 110 }, speedX: { min: -15, max: 15 }, lifespan: 500,
      scale: { start: 0.6, end: 0 }, tint: [C.cyan, C.pink], blendMode: 'ADD', frequency: 40
    });

    const start = () => leave(this, () => this.scene.start('Game'));
    const playIt = () => { audio.unlock(); audio.whoosh(); start(); };
    const label = () => `Sound: ${audio.muted ? 'off' : 'on'}`;
    const mute = () => { audio.toggleMute(); sound.caption.setText(label()); };
    const playButton = button(this, W / 2, OY + 490, 'Play', playIt);
    const sound = button(this, W / 2, OY + 575, label(), mute);
    slideIn(this, [playButton, sound]);

    this.add.text(W / 2, OY + 655, `High score: ${getBest()}`, text(24, '#ffd447')).setOrigin(0.5);
    const help = this.sys.game.device.input.touch
      ? 'Drag anywhere to fly\nCollect coins, dodge the mines'
      : 'Move: arrows, WASD or drag\nPause: P or Esc    Mute: M';
    this.add.text(W / 2, OY + 730, help, { ...text(18, '#b9a8ff'), align: 'center' }).setOrigin(0.5);
    this.input.keyboard.on('keydown-ENTER', playIt);
    this.input.keyboard.on('keydown-SPACE', playIt);
    this.input.keyboard.on('keydown-M', mute);
  }

  update(_, delta) { this.bg.scroll(delta * 0.04); }
}
