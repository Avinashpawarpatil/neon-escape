import Phaser from 'phaser';
import { W, H, OY, text } from '../config.js';
import { button, slideIn } from '../ui/Button.js';
import { leave } from '../ui/transition.js';

export default class PauseScene extends Phaser.Scene {
  constructor() { super('Pause'); }

  create() {
    this.leaving = false;
    const shade = this.add.rectangle(0, 0, W, H, 0x05030f, 0.78).setOrigin(0).setInteractive().setAlpha(0);
    this.tweens.add({ targets: shade, alpha: 1, duration: 180 });
    this.add.text(W / 2, OY + 240, 'Paused', text(56, '#2ef2ff')).setOrigin(0.5);
    const resume = () => { if (this.leaving) return; this.scene.stop(); this.scene.resume('Game'); };
    slideIn(this, [
      button(this, W / 2, OY + 380, 'Resume', resume),
      button(this, W / 2, OY + 465, 'Restart', () => leave(this, () => { this.scene.stop(); this.scene.get('Game').scene.restart(); })),
      button(this, W / 2, OY + 550, 'Main menu', () => leave(this, () => { this.scene.stop('Game'); this.scene.start('Menu'); }))
    ]);
    this.input.keyboard.on('keydown-P', resume);
    this.input.keyboard.on('keydown-ESC', resume);
  }
}
