import { W, H, C } from '../config.js';

export function background(scene) {
  scene.add.graphics().fillGradientStyle(0x1c0a48, 0x0a1244, C.bg, C.bg, 1).fillRect(0, 0, W, H);
  const layers = [['stars', 0.25, 0.7], ['grid', 1, 1], ['streaks', 2.4, 0.45]].map(([key, rate, alpha]) =>
    ({ rate, tile: scene.add.tileSprite(0, 0, W, H, key).setOrigin(0).setAlpha(alpha) }));
  return { scroll(amount) { for (const l of layers) l.tile.tilePositionY -= amount * l.rate; } };
}
