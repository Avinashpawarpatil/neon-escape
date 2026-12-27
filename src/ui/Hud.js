import { W, text } from '../config.js';
import { getBest } from '../systems/Storage.js';
import { button } from './Button.js';

export default class Hud {
  constructor(scene, onPause) {
    scene.add.rectangle(0, 0, W, 76, 0x0d0826, 0.85).setOrigin(0).setDepth(10);
    this.best = getBest();
    this.score = scene.add.text(16, 10, '', text(28, '#2ef2ff')).setDepth(11);
    this.info = scene.add.text(16, 46, '', text(16, '#b9a8ff')).setDepth(11);
    button(scene, W - 50, 38, 'II', onPause, 64);
  }

  update(score, coins, level) {
    this.score.setText(`Score ${score}`);
    this.info.setText(`Coins ${coins}    Level ${level}    Best ${Math.max(score, this.best)}`);
  }
}
