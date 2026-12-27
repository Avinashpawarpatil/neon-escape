import { W, H } from '../config.js';

export function enter(scene) {
  scene.leaving = false;
  scene.cameras.main.fadeIn(300, 8, 5, 26);
}

// Fades this scene to black, then runs `next`. Ignores repeat calls.
export function leave(scene, next) {
  if (scene.leaving) return;
  scene.leaving = true;
  const veil = scene.add.rectangle(0, 0, W, H, 0x08051a).setOrigin(0).setAlpha(0).setDepth(100).setInteractive();
  scene.tweens.add({ targets: veil, alpha: 1, duration: 220, onComplete: next });
}
