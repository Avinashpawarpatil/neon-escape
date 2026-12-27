import { C, text } from '../config.js';
import { audio } from '../systems/audio.js';

export function button(scene, x, y, label, onClick, width = 260) {
  const glow = scene.add.rectangle(0, 0, width + 12, 74, C.purple, 0.2);
  const box = scene.add.rectangle(0, 0, width, 62, 0x1a0e3d, 0.95).setStrokeStyle(3, C.cyan);
  const caption = scene.add.text(0, 0, label, text(24)).setOrigin(0.5);
  const root = scene.add.container(x, y, [glow, box, caption]).setDepth(20);
  root.caption = caption;
  const scale = s => scene.tweens.add({ targets: root, scale: s, duration: 100 });
  box.setInteractive({ useHandCursor: true })
    .on('pointerover', () => { box.setFillStyle(0x3b1a8c); scale(1.06); })
    .on('pointerout', () => { box.setFillStyle(0x1a0e3d); scale(1); })
    .on('pointerdown', () => scale(0.95))
    .on('pointerup', () => { scale(1); audio.unlock(); audio.click(); onClick(); });
  return root;
}

export function slideIn(scene, items) {
  items.forEach((item, i) => scene.tweens.add({
    targets: item, x: { from: item.x - 60, to: item.x }, alpha: { from: 0, to: 1 },
    delay: 150 + i * 90, duration: 350, ease: 'Back.out'
  }));
}
