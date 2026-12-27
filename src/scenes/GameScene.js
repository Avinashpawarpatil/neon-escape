import Phaser from 'phaser';
import { W, H, C, text } from '../config.js';
import { enter, leave } from '../ui/transition.js';
import Player from '../objects/Player.js';
import Spawner from '../systems/Spawner.js';
import Hud from '../ui/Hud.js';
import { background } from '../ui/background.js';
import { difficulty } from '../systems/difficulty.js';
import { saveBest, getBest } from '../systems/Storage.js';
import { audio } from '../systems/audio.js';

export default class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }

  create() {
    this.elapsed = 0;
    this.coins = 0;
    this.score = 0;
    this.over = false;
    this.level = 1;
    this.bg = background(this);
    this.player = new Player(this);
    this.spawner = new Spawner(this);
    this.hud = new Hud(this, () => this.pauseGame());
    this.burst = this.add.particles(0, 0, 'spark', {
      speed: { min: 80, max: 320 }, lifespan: 600, scale: { start: 0.8, end: 0 }, blendMode: 'ADD', emitting: false
    }).setDepth(8);
    this.physics.add.overlap(this.player, this.spawner.coins, (_, coin) => this.collect(coin));
    this.physics.add.overlap(this.player, this.spawner.obstacles, () => this.crash());

    const kb = this.input.keyboard;
    kb.on('keydown-P', () => this.pauseGame());
    kb.on('keydown-ESC', () => this.pauseGame());
    kb.on('keydown-M', () => audio.toggleMute());

    const autoPause = () => this.pauseGame();
    this.game.events.on('blur', autoPause).on('hidden', autoPause);
    this.events.on('resume', () => { kb.resetKeys(); this.player.last = null; audio.startMusic(); });
    this.events.once('shutdown', () => {
      this.game.events.off('blur', autoPause).off('hidden', autoPause);
      this.events.off('resume');
      audio.stopMusic();
    });
    audio.startMusic();
    enter(this);
    this.player.setAlpha(0);
    this.tweens.add({ targets: this.player, alpha: 1, y: { from: H + 40, to: H - 140 }, duration: 450, ease: 'Back.out' });
  }

  update(_, delta) {
    if (this.over) return;
    const dt = Math.min(delta, 50);
    this.elapsed += dt / 1000;
    const level = difficulty(this.elapsed);
    this.bg.scroll(level.speed * dt / 2000);
    this.player.move(dt);
    if (level.level > this.level) this.announce(level.level);
    this.spawner.update(dt, level);
    this.score = Math.floor(this.elapsed * 10) + this.coins * 50;
    this.hud.update(this.score, this.coins, level.level);
  }

  collect(coin) {
    if (this.over) return;
    this.burst.setParticleTint(C.gold);
    this.burst.explode(12, coin.x, coin.y);
    this.spawner.collectEffect(coin.x, coin.y);
    this.spawner.remove(coin);
    this.tweens.add({ targets: this.hud.score, scale: { from: 1.25, to: 1 }, duration: 200 });
    this.coins++;
    audio.coin();
  }

  crash() {
    if (this.over) return;
    this.over = true;
    const best = getBest();
    saveBest(this.score);
    audio.stopMusic();
    audio.crash();
    this.burst.setParticleTint(C.pink);
    this.burst.explode(50, this.player.x, this.player.y);
    this.player.trail.stop();
    this.player.disableBody(true, true);
    this.physics.pause();
    this.cameras.main.flash(180, 255, 61, 166);
    const wave = this.add.image(this.player.x, this.player.y, 'ring').setTint(C.pink).setDepth(9);
    this.tweens.add({ targets: wave, scale: 6, alpha: 0, duration: 600, onComplete: () => wave.destroy() });
    this.cameras.main.shake(300, 0.015);
    const data = { score: this.score, coins: this.coins, record: this.score > best, level: this.level, time: Math.floor(this.elapsed) };
    this.time.delayedCall(800, () => leave(this, () => this.scene.start('GameOver', data)));
  }

  announce(level) {
    this.level = level;
    audio.level();
    const banner = this.add.text(W / 2, 180, `Level ${level}`, text(44, '#2ef2ff')).setOrigin(0.5).setDepth(9).setAlpha(0);
    this.tweens.add({ targets: banner, alpha: 1, scale: { from: 1.6, to: 1 }, duration: 300, hold: 500, yoyo: true, onComplete: () => banner.destroy() });
  }

  pauseGame() {
    if (this.over || !this.scene.isActive()) return;
    audio.stopMusic();
    this.scene.pause();
    this.scene.launch('Pause');
  }
}
